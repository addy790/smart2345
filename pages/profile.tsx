import React, { useEffect, useState } from 'react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '../firebaseConfig'; // Assuming firebaseConfig.js/ts
import { useRouter } from 'next/router';

const ProfilePage = () => {
  const [user, loading, error] = useAuthState(auth);
  const [profile, setProfile] = useState<any>(null);
  const [profileLoading, setProfileLoading] = useState(true);
  const router = useRouter();

  const [editing, setEditing] = useState(false);
  const [editedProfile, setEditedProfile] = useState<any>(null);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  useEffect(() => {
    const fetchProfile = async () => {
      if (user) {
        try {
          const response = await fetch(`/api/getUser?userId=${user.uid}`); // Use the backend function
          if (response.ok) {
            const data = await response.json();
            setProfile(data);
            setEditedProfile(data);
          } else {
            console.log('No such document!');
            setProfile({}); // Set empty object if no profile exists
          }
          setProfileLoading(false);
        } catch (err) {
          console.error('Error fetching profile:', err);
          setProfileLoading(false);
        }
      }
    };

    if (user) {
      fetchProfile();
    }
  }, [user]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEditedProfile({ ...editedProfile, [name]: value });
  };
  
  const handleSaveProfile = async () => {
    if (user) {
      try {
        // Call the backend function to update the user profile
        const response = await fetch('/api/updateProfile', { // Assuming /api/updateProfile is your endpoint
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ userId: user.uid, profileData: editedProfile }),
        });
        if (response.ok) {
          setProfile(editedProfile); // Update local state on success
          setEditing(false); // Exit editing mode
        } else {
          console.error('Error updating profile:', response.statusText);
        }
      } catch (err) {
        console.error('Error updating profile:', err);
      }
    }
  };

  if (loading || profileLoading) {
    return <div>Loading profile...</div>;
  }

  if (error) {
    return <div>Error loading user: {error.message}</div>;
  }

  if (!user) {
    return <div>Redirecting to login...</div>;
  }

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6 text-center">User Profile</h1>
      {profile ? (
        !editing ? (
          <div>
            <div className="mb-4 pb-4 border-b border-gray-200">
              <p className="mb-2"><strong className="font-semibold">Email:</strong> {user.email}</p>
              <p style={{ margin: '5px 0' }}><strong>Location:</strong> {profile.location || 'Not specified'}</p>
              {/* Add more profile information here */}
            </div>
            <button
              onClick={() => setEditing(true)}
              style={{
                backgroundColor: '#007bff',
                color: 'white',
                padding: '10px 15px',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                fontSize: '16px',
                marginRight: '10px'
              }}
            >
              Edit Profile
            </button>
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <label htmlFor="location" className="block text-gray-700 text-sm font-bold mb-2">Location:</label>
              <input type="text" id="location" name="location" value={editedProfile?.location || ''} onChange={handleInputChange} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" />
            </div>
            <button onClick={handleSaveProfile} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mr-2 focus:outline-none focus:shadow-outline">
              Save Profile
            </button>
            <button onClick={() => {
 setEditing(false);
              setEditedProfile(profile); // Revert changes if canceled
            }}
              className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            >
              Cancel
            </button>
          </div>
        )
      ) : (
        <p>Profile data not found.</p>
      )}
    </div>
  );
};

export default ProfilePage;