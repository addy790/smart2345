import { useState, useEffect } from 'react';
import Head from 'next/head';

interface Task {
  id: string;
  description: string;
  location: string;
  category: string;
  status: string;
  assignedVolunteer: string | null;
  suggestedByGemini?: boolean; // Added to mark tasks suggested by Gemini
}

const TasksPage: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [claiming, setClaiming] = useState<string | null>(null);
  const [suggestedTasks, setSuggestedTasks] = useState<Task[]>([]); // State for suggested tasks

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await fetch('/api/tasks'); // Assuming /api/tasks is your backend endpoint
        if (!response.ok) {
          throw new Error(`Error fetching tasks: ${response.statusText}`);
        }
        // Assuming the API might return suggested tasks separately or as part of the main list
        // For now, we'll simulate some suggested tasks for demonstration
        const data = await response.json();
        setTasks(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();

    // Simulate fetching suggested tasks from Gemini
    const fetchSuggestedTasks = async () => {
      // In a real application, this would call a backend endpoint that uses Gemini
      // For demonstration, we'll create a couple of dummy suggested tasks
      setSuggestedTasks([
        { id: 'gemini-task-1', description: 'Help elderly neighbor with groceries', location: 'Elm Street', category: 'Errands', status: 'open', assignedVolunteer: null, suggestedByGemini: true },
      ]);
    };
    fetchSuggestedTasks();
  }, []);

  const handleClaimTask = async (taskId: string) => {
    setClaiming(taskId);
    try {
      // In a real application, you would get the user ID from your authentication context
      const userId = 'current_user_id'; // TODO: Replace with actual user ID from auth context
      const response = await fetch(`/api/tasks/${taskId}/claim`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ userId }),
      });
      if (!response.ok) {
        throw new Error(`Error claiming task: ${response.statusText}`);
      }
      // Optionally refresh the tasks list or update the state to reflect the claim
      // For simplicity, let's update the state to mark the task as claimed by the current user
      setTasks(tasks.map(task =>
        task.id === taskId ? { ...task, status: 'claimed', assignedVolunteer: userId } : task
      ));
      console.log(`Task ${taskId} claimed successfully`);
    } finally {
      setClaiming(null);
    }
  };

  if (loading) {
    return <p>Loading tasks...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <div style={styles.container}>
      <Head>
        <title>Available Tasks - Smart Community Task System</title>
        <meta name="description" content="List of available community tasks" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main>
        <h1 className="page-heading">Available Tasks</h1>

        {/* Suggested Tasks Section */}
        {suggestedTasks.length > 0 && (
          <div className="suggested-tasks-section">
            <h2 className="suggested-tasks-heading">Suggested Tasks (Powered by Gemini)</h2>
            <ul className="task-list">
              {suggestedTasks.map(task => (
                <li key={task.id} className="task-item suggested-task"> {/* Highlight suggested tasks with a different background */}
                  <h3 className="task-title">{task.description}</h3>
                  <p className="task-details">Location: {task.location}</p>
                  <p style={styles.taskDetails}>Category: {task.category}</p>
                  <p style={styles.taskDetails}>Status: {task.status}</p>
                  {task.status === 'open' && (
                    <button
                      onClick={() => handleClaimTask(task.id)}
                      disabled={claiming === task.id}
                      style={{
                        
                      Claim Task
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* All Available Tasks Section */}
        {tasks.length === 0 ? (
          <p className="no-tasks-message">No tasks available at the moment.</p>
        ) : (
          <ul className="task-list">
            {tasks.map(task => (
              <li key={task.id} className="task-item">
                <h3 className="task-title">{task.description}</h3>
                <p className="task-details">Location: {task.location}</p>
                {task.status === 'open' && (
                  <button
                    onClick={() => handleClaimTask(task.id)}
                    disabled={claiming === task.id}
                  >
                    Claim Task
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
};

export default TasksPage;

const styles = {
  container: {
    padding: '20px',
    maxWidth: '800px',
    margin: '0 auto',
  },
  taskDetails: {
    color: '#666',
    fontSize: '0.9em',
    marginBottom: '10px',
  },
};
