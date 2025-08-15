import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { getAuth } from 'firebase/auth';
import Head from 'next/head';
import Link from 'next/link';

// Initialize Firebase Auth
const auth = getAuth();
interface Opportunity {
  id: string;
  title: string;
  description: string;
  location: string;
  date: string;
  skills: string[];
}

const OpportunityDetails: React.FC = () => {
  const router = useRouter(); // Get router object to access URL parameters
  const { id } = router.query; // Extract the opportunity ID from the URL

  const [opportunity, setOpportunity] = useState<Opportunity | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  // State to manage the sign-up button loading state
  const [signingUp, setSigningUp] = useState(false);

  useEffect(() => {
    const fetchOpportunityDetails = async () => {
      if (!id) return;

      setLoading(true);
      setError(null);
      try {
        // Fetch opportunity details from the backend API endpoint
        const response = await fetch(`/api/getOpportunity?id=${id}`);
        if (!response.ok) {
          throw new Error(`Error fetching opportunity: ${response.statusText}`);
        }
        const data = await response.json();
        setOpportunity(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOpportunityDetails();
  }, [id]);

  const handleSignUp = async () => {
    const user = auth.currentUser;
    if (!user) {
      // Prompt user to log in if not authenticated
      alert('Please log in to sign up for an opportunity.');
      return;
    }

    if (!opportunity) return;

    setSigningUp(true);
    try {
      const response = await fetch('/api/signUpForOpportunity', {
        method: 'POST',
        // Set content type to JSON
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ opportunityId: opportunity.id, userId: user.uid }),
      });
      if (response.ok) {
        alert('Successfully signed up for the opportunity!');
      } else {
        alert('Failed to sign up for the opportunity.');
      }
    } catch (err) {
      alert('An error occurred while signing up.');
    } finally {
      setSigningUp(false);
    }
  };

  // Display loading state
  if (loading) {
    return <div>Loading opportunity details...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  // Display message if opportunity is not found
  if (!opportunity) {
    return <div>Opportunity not found.</div>;
  }

  // Render opportunity details
  return (
    <div className="container"> {/* Use a container class for styling */}
      <Head>
        <title>{opportunity.title} - Opportunity Details</title>
        <meta name="description" content={`Details for ${opportunity.title}`} />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Back link for navigation */}
      <h1>{opportunity.title}</h1>
      <p><strong>Description:</strong> {opportunity.description}</p>
      <p><strong>Location:</strong> {opportunity.location}</p>
      <p><strong>Date:</strong> {opportunity.date}</p>
      <p><strong>Required Skills:</strong> {opportunity.skills.join(', ')}</p>

      <button onClick={handleSignUp} disabled={signingUp}>{signingUp ? 'Signing Up...' : 'Express Interest / Sign Up'}</button>
      {/* Add more details as needed, e.g., contact info */}

      {/* Basic styling could be applied here or in globals.css */}
      <style jsx>{`
        .container {
          padding: 20px;
        }
      `}</style>
    </div>
  );
};

export default OpportunityDetails;

export default OpportunityDetails;