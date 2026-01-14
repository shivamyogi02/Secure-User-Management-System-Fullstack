import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import AdminSidebar from "../components/AdminSidebar";
import axios from "axios";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const COLORS = ["#22c55e", "#3b82f6"];

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get(
          "http://localhost:8080/api/admin/stats",
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );
        setStats(res.data);
      } catch (err) {
        setError("Failed to load admin statistics");
      }
    };

    fetchStats();
  }, []);

  const barData = stats
    ? [
        { name: "Users", count: stats.users },
        { name: "Admins", count: stats.admins },
      ]
    : [];

  const pieData = stats
    ? [
        { name: "Users", value: stats.users },
        { name: "Admins", value: stats.admins },
      ]
    : [];

  return (
    <DashboardLayout sidebar={<AdminSidebar />}>
      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-white mb-1">
          Admin Control Panel 🚀
        </h1>
        <p className="text-gray-400">Real-time system overview</p>
      </div>

      {error && (
        <p className="text-red-400 mb-6 font-medium">{error}</p>
      )}

      {/* STATS CARDS */}
      {stats && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <p className="text-gray-400 text-sm">Total Users</p>
            <h2 className="text-2xl font-semibold text-white mt-2">
              {stats.totalUsers}
            </h2>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <p className="text-gray-400 text-sm">Admins</p>
            <h2 className="text-2xl font-semibold text-blue-400 mt-2">
              {stats.admins}
            </h2>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <p className="text-gray-400 text-sm">Users</p>
            <h2 className="text-2xl font-semibold text-green-400 mt-2">
              {stats.users}
            </h2>
          </div>
        </div>
      )}

      {/* CHARTS */}
      {stats && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* BAR CHART */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-white mb-4">
              Users vs Admins
            </h3>

            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={barData}>
                <XAxis dataKey="name" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip />
                <Bar dataKey="count" fill="#22c55e" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* PIE CHART */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-white mb-4">
              Role Distribution
            </h3>

            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label
                >
                  {pieData.map((_, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default AdminDashboard;
