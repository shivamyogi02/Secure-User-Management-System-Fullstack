import DashboardLayout from "../layouts/DashboardLayout";
import AdminSidebar from "../components/AdminSidebar";
import { Outlet } from "react-router-dom";

const AdminDashboard = () => {
  return (
    <DashboardLayout sidebar={<AdminSidebar />}>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-white mb-1">
          Admin Control Panel 🚀
        </h1>
        <p className="text-gray-400">
          Manage users, roles, and system configuration
        </p>
      </div>

      {/* Admin Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <p className="text-gray-400 text-sm">System Status</p>
          <h2 className="text-xl font-semibold text-green-400 mt-2">
            Operational
          </h2>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <p className="text-gray-400 text-sm">Total Users</p>
          <h2 className="text-xl font-semibold text-white mt-2">128</h2>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <p className="text-gray-400 text-sm">Admins</p>
          <h2 className="text-xl font-semibold text-white mt-2">3</h2>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <p className="text-gray-400 text-sm">Security Level</p>
          <h2 className="text-xl font-semibold text-yellow-400 mt-2">High</h2>
        </div>
      </div>

      <Outlet />
    </DashboardLayout>
  );
};

export default AdminDashboard;
