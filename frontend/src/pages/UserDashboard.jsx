import DashboardLayout from "../layouts/DashboardLayout";
import UserSidebar from "../components/UserSidebar";

const UserDashboard = () => {
  return (
    <DashboardLayout sidebar={<UserSidebar />}>
      {/* Welcome */}
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-white mb-1">
          Welcome back 👋
        </h1>
        <p className="text-gray-400">
          Here’s what’s happening with your account today
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <p className="text-gray-400 text-sm">Account Status</p>
          <h2 className="text-xl font-semibold text-green-400 mt-2">
            Active
          </h2>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <p className="text-gray-400 text-sm">Role</p>
          <h2 className="text-xl font-semibold text-blue-400 mt-2">
            USER
          </h2>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <p className="text-gray-400 text-sm">Last Login</p>
          <h2 className="text-xl font-semibold text-white mt-2">
            Just now
          </h2>
        </div>
      </div>

      {/* Activity */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">
          Recent Activity
        </h3>
        <ul className="space-y-3 text-gray-400 text-sm">
          <li>✅ Logged into dashboard</li>
          <li>🔐 Authentication successful</li>
          <li>🧭 Navigated to dashboard</li>
        </ul>
      </div>
    </DashboardLayout>
  );
};

export default UserDashboard;
