import React, { useEffect, useState } from 'react';
import Link from 'next/link';

interface Opportunity {
  id: string;
  title: string;
  description: string;
  // Add other opportunity fields here
}

const ManageOpportunitiesPage = () => {
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchOpportunities = async () => {
      try {
        const res = await fetch('/api/getOpportunities');
        if (!res.ok) {
          throw new Error(`Error fetching opportunities: ${res.statusText}`);
        }
        const data = await res.json();
        setOpportunities(data);
      } catch (err: any) {
        setError(err.message);
        console.error('Error fetching opportunities:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchOpportunities();
  }, []);

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this opportunity?')) {
      try {
        const res = await fetch(`/api/deleteOpportunity`, {
          method: 'POST', // Or 'DELETE' depending on your backend
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ id }),
        });

        if (!res.ok) {
          throw new Error(`Error deleting opportunity: ${res.statusText}`);
        }

        // Remove the deleted opportunity from the state
        setOpportunities(opportunities.filter(opportunity => opportunity.id !== id));
      } catch (err: any) {
        console.error('Error deleting opportunity:', err);
        alert(`Failed to delete opportunity: ${err.message}`);
      }
    }
  };

  if (loading) {
    return <div>Loading opportunities...</div>;
  }

  if (error) {
    return <div>Error loading opportunities: {error}</div>;
  }

  return (
    <div className="container">
      <h1>Manage Opportunities</h1>
      <Link href="/admin/opportunities/new" legacyBehavior>
        <a className="button">Create New Opportunity</a>
      </Link>
      <div className="opportunity-list">
        {opportunities.length === 0 ? (
          <p>No opportunities found.</p>
        ) : (
          opportunities.map(opportunity => (
            <div key={opportunity.id} className="opportunity-item">
              <h3>{opportunity.title}</h3>
              <p>{opportunity.description}</p>
              <div className="button-group">
                <Link href={`/admin/opportunities/${opportunity.id}`} legacyBehavior>
                  <a className="button edit-button">Edit</a>
                </Link>
                <button className="button delete-button" onClick={() => handleDelete(opportunity.id)}>Delete</button>
              </div>
            </div>
          ))
        )}
      </div>

      <style jsx>{`
        .container {
          padding: 20px;
        }
        .button {
          display: inline-block;
          background-color: #0070f3;
          color: white;
          padding: 8px 16px;
          border-radius: 4px;
          text-decoration: none;
          margin-bottom: 20px;
          border: none;
          cursor: pointer;
          font-size: 1rem;
        }
        .opportunity-list {
          margin-top: 20px;
        }
        .opportunity-item {
          border: 1px solid #ddd;
          border-radius: 8px;
          padding: 15px;
          margin-bottom: 15px;
          display: flex;
          flex-direction: column;
        }
        .opportunity-item h3 {
          margin-top: 0;
          margin-bottom: 5px;
        }
        .opportunity-item p {
          margin-bottom: 10px;
        }
        .button-group {
          display: flex;
          gap: 10px;
          margin-top: auto; /* Push buttons to the bottom */
        }
        .edit-button {
          background-color: #ffb100; /* Example edit color */
        }
        .delete-button {
          background-color: #f44336; /* Example delete color */
        }
        .delete-button:hover {
          background-color: #d32f2f;
        }
      `}</style>
    </div>
  );
};

export default ManageOpportunitiesPage;