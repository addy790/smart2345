import React, { useEffect, useState } from 'react';

interface User {
  id: string;
  email: string;
  role: string; // Assuming user data includes a role field
}

const ManageUsersPage: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        // You will need to create a backend endpoint like /api/admin/users
        // that fetches all users (with appropriate admin authentication and authorization checks)
        const res = await fetch('/api/admin/users');
        if (!res.ok) {
          throw new Error(`Error fetching users: ${res.statusText}`);
        }
        const data = await res.json();
        setUsers(data);
      } catch (err: any) {
        setError(err.message);
        console.error('Error fetching users:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) {
    return <div>Loading users...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div className="container">
      <h1>Manage Users</h1>
      <div className="user-list">
        {users.length === 0 ? (
          <p>No users found.</p>
        ) : (
          <ul>
            {users.map(user => (
              <li key={user.id} className="user-item">
                <div>
                  <strong>Email:</strong> {user.email}
                </div>
                <div>
                  <strong>Role:</strong> {user.role}
                </div>
                {/* Add actions like Edit/Delete user here later */}
              </li>
            ))}
          </ul>
        )}
      </div>

      <style jsx>{`
        .container {
          padding: 20px;
        }
        .user-list ul {
          list-style: none;
          padding: 0;
        }
        .user-item {
          border: 1px solid #ddd;
          border-radius: 4px;
          padding: 10px;
          margin-bottom: 10px;
          background-color: #f9f9f9;
        }
        .user-item div {
          margin-bottom: 5px;
        }
        .user-item div:last-child {
          margin-bottom: 0;
        }
      `}</style>
    </div>
  );
};

export default ManageUsersPage;