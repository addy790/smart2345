import Head from 'next/head';
import Link from 'next/link';
import { useEffect, useState } from 'react';

interface Opportunity {
  id: string;
  title: string;
  description: string;
  // Add other relevant fields here (e.g., location, date)
}

const Opportunities: React.FC = () => {
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchOpportunities = async () => {
      // Placeholder data fetching logic
      try {
        // In a real application, you would fetch data from your backend API here.
        // For this example, we'll use a simple setTimeout to simulate a network request
        // and return some dummy data.
        await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network delay

        const dummyData: Opportunity[] = [
          { id: '1', title: 'Help at Local Animal Shelter', description: 'Assist with caring for animals and maintaining the shelter.' },
          { id: '2', title: 'Community Garden Cleanup', description: 'Help beautify our local community garden.' },
        ];
        const response = await fetch(`/api/getOpportunities?searchTerm=${encodeURIComponent(searchTerm)}`);
        if (!response.ok) {
          throw new Error(`Error fetching opportunities: ${response.statusText}`);
        }
        const data = await response.json();
        setOpportunities(data);
      } catch (err: any) {
        // If the API call fails, use the dummy data as a fallback
        console.error('Error fetching opportunities:', err); // Log the error for debugging
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOpportunities();
  }, []);

  return (
    <div>
      <Head>
        <title>Volunteer Opportunities</title>
        <meta name="description" content="Find volunteer opportunities in your community" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="container mx-auto py-8">
        <h1 className="text-3xl font-bold mb-6">Volunteer Opportunities</h1>
        
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search opportunities..."
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading && <p>Loading opportunities...</p>}
          {error && <p className="text-red-500">Error: {error}</p>}
          {!loading && !error && opportunities.length === 0 && <p>No opportunities found.</p>}
          {opportunities.map((opportunity) => (
            
              <div key={opportunity.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="p-6">
                  <h2 className="text-xl font-semibold mb-2">{opportunity.title}</h2>
                  <p className="text-gray-700 mb-4">{opportunity.description}</p>
                  <Link href={`/opportunities/${opportunity.id}`} className="text-blue-600 hover:underline">
                    View Details
                  </Link>
                </div>
              </div>
          ))}

        </div>
      </main>
    </div>
  );
};

export default Opportunities;