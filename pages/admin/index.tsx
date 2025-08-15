import Link from 'next/link';
import React from 'react';

const AdminDashboard: React.FC = () => {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-2">User Management</h2>
          <p className="text-gray-600 mb-4">Manage user accounts and roles.</p>
          <Link href="/admin/users">
            <a className="text-blue-500 hover:underline">Manage Users</a>
          </Link>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-2">Opportunity Management</h2>
          <p className="text-gray-600 mb-4">Create, edit, and delete volunteer opportunities.</p>
          <Link href="/admin/opportunities">
            <a className="text-blue-500 hover:underline">Manage Opportunities</a>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;