import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';

// Assume Firebase Admin SDK is initialized elsewhere
// admin.initializeApp();

const db = admin.firestore();

export const createTask = functions.https.onRequest(async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).send('Method Not Allowed');
  }

  try {
    const taskData = req.body;

    if (!taskData || !taskData.description || !taskData.location) {
      return res.status(400).send('Missing task details in request body');
    }

    const taskRef = await db.collection('tasks').add({
      ...taskData,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      status: 'open', // Default status
    });

    res.status(201).send({ id: taskRef.id, message: 'Task created successfully' });
  } catch (error) {
    console.error('Error creating task:', error);
    res.status(500).send('Error creating task');
  }
});

export const getTasks = functions.https.onRequest(async (req, res) => {
  if (req.method !== 'GET') {
    return res.status(405).send('Method Not Allowed');
  }

  try {
    const tasksSnapshot = await db.collection('tasks').get();
    const tasks = tasksSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.status(200).json(tasks);
  } catch (error) {
    console.error('Error getting tasks:', error);
    res.status(500).send('Error getting tasks');
  }
});

export const claimTask = functions.https.onRequest(async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).send('Method Not Allowed');
  }

  try {
    const { taskId, userId } = req.body;

    if (!taskId || !userId) {
      return res.status(400).send('Missing taskId or userId in request body');
    }

    const taskRef = db.collection('tasks').doc(taskId);
    const taskDoc = await taskRef.get();

    if (!taskDoc.exists) {
      return res.status(404).send('Task not found');
    }

    await taskRef.update({
      status: 'claimed',
      assignedVolunteer: userId,
    });

    res.status(200).send({ message: 'Task claimed successfully' });
  } catch (error) {
    console.error('Error claiming task:', error);
    res.status(500).send('Error claiming task');
  }
});

export const getTaskById = functions.https.onRequest(async (req, res) => {
  if (req.method !== 'GET') {
    return res.status(405).send('Method Not Allowed');
  }

  try {
    const taskId = req.query.taskId as string;

    if (!taskId) {
      return res.status(400).send('Missing taskId in query parameters');
    }

    const taskRef = db.collection('tasks').doc(taskId);
    const taskDoc = await taskRef.get();

    if (!taskDoc.exists) {
      return res.status(404).send('Task not found');
    }

    res.status(200).json({ id: taskDoc.id, ...taskDoc.data() });
  } catch (error) {
    console.error('Error getting task by ID:', error);
    res.status(500).send('Error getting task by ID');
  }
});

export const updateTaskStatus = functions.https.onRequest(async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).send('Method Not Allowed');
  }

  try {
    const { taskId, status } = req.body;
    await db.collection('tasks').doc(taskId).update({ status });
    res.status(200).send({ message: 'Task status updated successfully' });
  } catch (error) {
    console.error('Error updating task status:', error);
    res.status(500).send('Error updating task status');
  }
});

export const getUserById = functions.https.onRequest(async (req, res) => {
  if (req.method !== 'GET') {
    return res.status(405).send('Method Not Allowed');
  }

  try {
    const userId = req.query.userId as string;

    if (!userId) {
      return res.status(400).send('Missing userId in query parameters');
    }

    const userRef = db.collection('users').doc(userId);
    const userDoc = await userRef.get();

    if (!userDoc.exists) {
      return res.status(404).send('User not found');
    }

    res.status(200).json({ id: userDoc.id, ...userDoc.data() });
  } catch (error) {
    console.error('Error getting user by ID:', error);
    res.status(500).send('Error getting user by ID');
  }
});

export const updateUserProfile = functions.https.onRequest(async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).send('Method Not Allowed');
  }

  try {
    const { userId, profileData } = req.body;

    if (!userId || !profileData) {
      return res.status(400).send('Missing userId or profileData in request body');
    }

    await db.collection('users').doc(userId).update(profileData);
    res.status(200).send({ message: 'User profile updated successfully' });
  } catch (error) {
    console.error('Error updating user profile:', error);
    res.status(500).send('Error updating user profile');
  }
});

export const sendNotification = functions.https.onRequest(async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).send('Method Not Allowed');
  }

  try {
    const { recipientId, messageContent } = req.body;

    if (!recipientId || !messageContent) {
      return res.status(400).send('Missing recipientId or messageContent in request body');
    }

    console.log(`Notification for user ${recipientId}: ${messageContent}`);

    res.status(200).send({ message: 'Notification sent (placeholder)' });
  } catch (error) {
    console.error('Error sending notification:', error);
    res.status(500).send('Error sending notification');
  }
});

export const generateReport = functions.https.onRequest(async (req, res) => {
  if (req.method !== 'GET') {
    return res.status(405).send('Method Not Allowed');
  }

  try {
    const reportParams = req.query; // e.g., { startDate: '2023-01-01', endDate: '2023-12-31' }

    // Placeholder logic for generating a report
    console.log('Generating report with params:', reportParams);

    // Return dummy report data for now
    const dummyReportData = { totalTasks: 100, completedTasks: 75, activeVolunteers: 50 };
    res.status(200).json(dummyReportData);
  } catch (error) {
    console.error('Error generating report:', error);
    res.status(500).send('Error generating report');
  }
});

export const getOpportunities = functions.https.onRequest(async (req, res) => {
  if (req.method !== 'GET') {
    return res.status(405).send('Method Not Allowed');
  }

  try {
    const { searchTerm } = req.query;

    let opportunitiesQuery: admin.firestore.Query = db.collection('opportunities');

    // Basic filtering by title or description for now
    if (searchTerm && typeof searchTerm === 'string') {
      // Note: Firestore's 'where' clause has limitations for complex text search.
      // For real-world applications, consider a dedicated search service like Algolia or Elasticsearch.
      // This basic approach searches for documents where the 'title' starts with the searchTerm.
      // You might need to adjust this based on your specific search requirements.
      opportunitiesQuery = opportunitiesQuery
        .where('title', '>=', searchTerm)
        .where('title', '<=', searchTerm + '\uf8ff');
    }

    // Basic keyword filtering (can be enhanced with full-text search)
    if (keywords && typeof keywords === 'string') {
      const keywordsArray = keywords.toLowerCase().split(' ');
      keywordsArray.forEach(keyword => {
        opportunitiesRef = opportunitiesRef.where('keywords', 'array-contains', keyword);
      });
    }

    const opportunitiesSnapshot = await opportunitiesQuery.get();
    const opportunities = opportunitiesSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.status(200).json(opportunities);
  } catch (error) {
    console.error('Error getting opportunities:', error);
    res.status(500).send('Error getting opportunities');
  }
});

export const getOpportunity = functions.https.onRequest(async (req, res) => {
  if (req.method !== 'GET') {
    return res.status(405).send('Method Not Allowed');
  }

  try {
    const opportunityId = req.query.opportunityId as string;
    const opportunityDoc = await db.collection('opportunities').doc(opportunityId).get();
    if (!opportunityDoc.exists) {
 return res.status(404).send('Opportunity not found');
    }
    res.status(200).json({ id: opportunityDoc.id, ...opportunityDoc.data() });
  } catch (error) {
    console.error('Error getting opportunity:', error);
    res.status(500).send('Error getting opportunity');
  }
});

export const createOpportunity = functions.https.onRequest(async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).send('Method Not Allowed');
  }

  try {
    const opportunityData = req.body;

    if (!opportunityData || !opportunityData.title || !opportunityData.description || !opportunityData.location) {
      return res.status(400).send('Missing opportunity details in request body');
    }

    const opportunityRef = await db.collection('opportunities').add({
      ...opportunityData,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      status: 'open', // Default status
    });

    res.status(201).send({ id: opportunityRef.id, message: 'Opportunity created successfully' });
  } catch (error) {
    console.error('Error creating opportunity:', error);
    res.status(500).send('Error creating opportunity');
  }
});

export const updateOpportunity = functions.https.onRequest(async (req, res) => {
  if (req.method !== 'PUT') {
    return res.status(405).send('Method Not Allowed');
  }

  try {
    const { opportunityId, opportunityData } = req.body;

    if (!opportunityId || !opportunityData) {
      return res.status(400).send('Missing opportunityId or opportunityData in request body');
    }

    const opportunityRef = db.collection('opportunities').doc(opportunityId);
    const opportunityDoc = await opportunityRef.get();

    if (!opportunityDoc.exists) {
      return res.status(404).send('Opportunity not found');
    }

    await opportunityRef.update(opportunityData);

    res.status(200).send({ message: 'Opportunity updated successfully' });
  } catch (error) {
    console.error('Error updating opportunity:', error);
    res.status(500).send('Error updating opportunity');
  }
});

export const deleteOpportunity = functions.https.onRequest(async (req, res) => {
  if (req.method !== 'DELETE') {
    return res.status(405).send('Method Not Allowed');
  }

  try {
    const opportunityId = req.query.opportunityId as string;
    await db.collection('opportunities').doc(opportunityId).delete();
    res.status(200).send({ message: 'Opportunity deleted successfully' });
  } catch (error) {
    console.error('Error deleting opportunity:', error);
    res.status(500).send('Error deleting opportunity');
  }
});

export const signUpForOpportunity = functions.https.onRequest(async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).send('Method Not Allowed');
  }

  try {
    const { opportunityId, userId } = req.body;

    if (!opportunityId || !userId) {
      return res.status(400).send('Missing opportunityId or userId in request body');
    }

    // Record the sign-up in a new collection called 'opportunitySignups'
    const signupRef = await db.collection('opportunitySignups').add({
      opportunityId: opportunityId,
      userId: userId,
      signedUpAt: admin.firestore.FieldValue.serverTimestamp(),
      status: 'pending', // or 'signed-up', depending on your workflow
    });

    res.status(201).send({ id: signupRef.id, message: 'Signed up for opportunity successfully' });
  } catch (error) {
    console.error('Error signing up for opportunity:', error);
    res.status(500).send('Error signing up for opportunity');
  }
});
