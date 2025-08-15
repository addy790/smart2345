import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';

const EditOpportunityPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const [opportunity, setOpportunity] = useState<any>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    // Add other fields as needed
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      const fetchOpportunity = async () => {
        try {
          const res = await fetch(`/api/getOpportunity?id=${id}`);
          if (!res.ok) {
            throw new Error(`Error fetching opportunity: ${res.statusText}`);
          }
          const data = await res.json();
          setOpportunity(data);
          setFormData({
            title: data.title || '',
            description: data.description || '',
            location: data.location || '',
            // Set other fields from fetched data
          });
          setLoading(false);
        } catch (err: any) {
          setError(err.message);
          setLoading(false);
        }
      };
      fetchOpportunity();
    }
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const res = await fetch(`/api/updateOpportunity?id=${id}`, {
        method: 'PUT', // Or POST, depending on your backend
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        throw new Error(`Error updating opportunity: ${res.statusText}`);
      }

      // Handle successful update (e.g., show a success message, redirect)
      alert('Opportunity updated successfully!');
      router.push('/admin/opportunities'); // Redirect back to the manage opportunities page
    } catch (err: any) {
      console.error('Error updating opportunity:', err);
      alert(`Error updating opportunity: ${err.message}`);
    }
  };

  if (loading) {
    return <div>Loading opportunity...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (!opportunity) {
    return <div>Opportunity not found.</div>;
  }

  return (
    <div>
      <h1>Edit Opportunity</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="title">Title:</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="description">Description:</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="location">Location:</label>
          <input
            type="text"
            id="location"
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
          />
        </div>
        {/* Add other input fields for other opportunity details */}
        <button type="submit">Save Changes</button>
      </form>
    </div>
  );
};

export default EditOpportunityPage;