import React, { useState } from 'react';
import { useRouter } from 'next/router';

const CreateOpportunityPage: React.FC = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  // Add state for other opportunity details

  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch('/api/createOpportunity', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title, description, location /*, other details */ }),
      });

      if (res.ok) {
        // Redirect to opportunities list or success page
        router.push('/admin/opportunities');
      } else {
        // Handle errors
        console.error('Failed to create opportunity');
      }
    } catch (error) {
      console.error('Error creating opportunity:', error);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Create New Opportunity</h1>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px', maxWidth: '400px' }}>
        <div>
          <label htmlFor="title" style={{ display: 'block', marginBottom: '5px' }}>Title:</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            style={{ width: '100%', padding: '8px' }}
          />
        </div>
        <div>
          <label htmlFor="description" style={{ display: 'block', marginBottom: '5px' }}>Description:</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            rows={4}
            style={{ width: '100%', padding: '8px' }}
          />
        </div>
        <div>
          <label htmlFor="location" style={{ display: 'block', marginBottom: '5px' }}>Location:</label>
          <input
            type="text"
            id="location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
            style={{ width: '100%', padding: '8px' }}
          />
        </div>
        {/* Add input fields for other relevant details */}
        <button type="submit" style={{ padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
          Create Opportunity
        </button>
      </form>
    </div>
  );
};

export default CreateOpportunityPage;