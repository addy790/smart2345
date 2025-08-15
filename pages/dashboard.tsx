import React from 'react';
import Link from 'next/link';

const DashboardPage: React.FC = () => {
  // Placeholder data for upcoming activities and recommended opportunities
  const upcomingActivities: { id: number; title: string; date: string }[] = []; // Placeholder for fetched data

  const recommendedOpportunities: { id: number; title: string; location: string }[] = []; // Placeholder for Gemini suggestions

  // In a real application, you would fetch the user's upcoming activities and recommended opportunities here

  const recommendedOpportunities = [
 { id: 101, title: 'Park Beautification', location: 'Central Park' }, // Example placeholder
  ];

  return (
    <div>
      <header>
        <h1>Volunteer Dashboard</h1>
      </header>

      <section>
        <h2>Upcoming Activities</h2>
        {upcomingActivities.length === 0 ? (
          <p>You have no upcoming activities.</p>
        ) : (
          <ul>
            {upcomingActivities.map(activity => (
              // In a real app, link to the opportunity details page
              <li key={activity.id}>
                {activity.title} - {activity.date}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h2>Profile</h2>
        <p>Manage your profile information.</p>
        <Link href="/profile">
          <a>Edit Profile</a>
        </Link>
      </section>

      <section>
        <h2>Recommended Opportunities (Powered by Gemini)</h2>
        {recommendedOpportunities.length === 0 ? (
          <p>No recommended opportunities at the moment.</p>
        ) : (
          // In a real app, this list would be populated by Gemini AI
          <ul>
            {recommendedOpportunities.map(opportunity => (
              <li key={opportunity.id}>
                {opportunity.title} - {opportunity.location}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
};

export default DashboardPage;