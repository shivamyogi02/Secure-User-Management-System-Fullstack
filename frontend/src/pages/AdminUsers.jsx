// // import DashboardLayout from "../layouts/DashboardLayout";
// // import AdminSidebar from "../components/AdminSidebar";

// // const AdminUsers = () => {
// //   return (
// //     <DashboardLayout sidebar={<AdminSidebar />}>
// //       <div className="mb-8">
// //         <h1 className="text-2xl font-semibold text-white mb-1">
// //           Users Management 👥
// //         </h1>
// //         <p className="text-gray-400">
// //           View and manage all registered users in the system
// //         </p>
// //       </div>

// //       {/* Stats */}
// //       <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
// //         <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
// //           <p className="text-gray-400 text-sm">Total Users</p>
// //           <h2 className="text-xl font-semibold text-white mt-2">128</h2>
// //         </div>

// //         <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
// //           <p className="text-gray-400 text-sm">Active Users</p>
// //           <h2 className="text-xl font-semibold text-green-400 mt-2">
// //             120
// //           </h2>
// //         </div>

// //         <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
// //           <p className="text-gray-400 text-sm">Admins</p>
// //           <h2 className="text-xl font-semibold text-blue-400 mt-2">3</h2>
// //         </div>
// //       </div>

// //       {/* Table */}
// //       <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
// //         <h3 className="text-lg font-semibold text-white mb-4">
// //           Registered Users
// //         </h3>

// //         <table className="w-full text-sm text-gray-300">
// //           <thead>
// //             <tr className="border-b border-gray-800 text-left">
// //               <th className="py-2">Name</th>
// //               <th>Email</th>
// //               <th>Role</th>
// //               <th>Status</th>
// //             </tr>
// //           </thead>
// //           <tbody>
// //             <tr className="border-b border-gray-800">
// //               <td className="py-2">John Doe</td>
// //               <td>john@example.com</td>
// //               <td className="text-blue-400">USER</td>
// //               <td className="text-green-400">Active</td>
// //             </tr>
// //             <tr>
// //               <td className="py-2">Admin</td>
// //               <td>admin@gmail.com</td>
// //               <td className="text-yellow-400">ADMIN</td>
// //               <td className="text-green-400">Active</td>
// //             </tr>
// //           </tbody>
// //         </table>
// //       </div>
// //     </DashboardLayout>
// //   );
// // };

// // export default AdminUsers;
// import { useEffect, useState } from "react";
// import DashboardLayout from "../layouts/DashboardLayout";
// import AdminSidebar from "../components/AdminSidebar";

// const AdminUsers = () => {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const fetchUsers = async () => {
//       try {
//         const token = localStorage.getItem("token");

//         const res = await fetch("http://localhost:8080/api/admin/users", {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         });

//         if (!res.ok) {
//           throw new Error("Failed to fetch users");
//         }

//         const data = await res.json();
//         setUsers(data);
//       } catch (err) {
//         setError("Failed to load users");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchUsers();
//   }, []);

//   return (
//     <DashboardLayout sidebar={<AdminSidebar />}>
//       <div className="mb-8">
//         <h1 className="text-2xl font-semibold text-white mb-1">
//           Users Management 👥
//         </h1>
//         <p className="text-gray-400">
//           View and manage all registered users in the system
//         </p>
//       </div>

//       {/* Stats */}
//       <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
//         <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
//           <p className="text-gray-400 text-sm">Total Users</p>
//           <h2 className="text-xl font-semibold text-white mt-2">
//             {users.length}
//           </h2>
//         </div>

//         <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
//           <p className="text-gray-400 text-sm">Admins</p>
//           <h2 className="text-xl font-semibold text-blue-400 mt-2">
//             {users.filter(u => u.role === "ROLE_ADMIN").length}
//           </h2>
//         </div>

//         <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
//           <p className="text-gray-400 text-sm">Users</p>
//           <h2 className="text-xl font-semibold text-green-400 mt-2">
//             {users.filter(u => u.role === "ROLE_USER").length}
//           </h2>
//         </div>
//       </div>

//       {/* Table */}
//       <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
//         <h3 className="text-lg font-semibold text-white mb-4">
//           Registered Users
//         </h3>

//         {loading && <p className="text-gray-400">Loading users...</p>}
//         {error && <p className="text-red-500">{error}</p>}

//         {!loading && !error && (
//           <table className="w-full text-sm text-gray-300">
//             <thead>
//               <tr className="border-b border-gray-800 text-left">
//                 <th className="py-2">Email</th>
//                 <th>Phone</th>
//                 <th>Role</th>
//                 <th>Status</th>
//               </tr>
//             </thead>
//             <tbody>
//               {users.map((u) => (
//                 <tr key={u.id} className="border-b border-gray-800">
//                   <td className="py-2">{u.email}</td>
//                   <td>{u.phone || "—"}</td>
//                   <td
//                     className={
//                       u.role === "ROLE_ADMIN"
//                         ? "text-yellow-400"
//                         : "text-blue-400"
//                     }
//                   >
//                     {u.role.replace("ROLE_", "")}
//                   </td>
//                   <td className="text-green-400">Active</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         )}
//       </div>
//     </DashboardLayout>
//   );
// };

// export default AdminUsers;
import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import AdminSidebar from "../components/AdminSidebar";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    const token = localStorage.getItem("token");
    const res = await fetch("http://localhost:8080/api/admin/users", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setUsers(await res.json());
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const toggleUser = async (id) => {
    const token = localStorage.getItem("token");
    await fetch(`http://localhost:8080/api/admin/users/${id}/toggle`, {
      method: "PUT",
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchUsers();
  };

  return (
    <DashboardLayout sidebar={<AdminSidebar />}>
      <h1 className="text-2xl font-semibold text-white mb-6">
        Users Management 👥
      </h1>

      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
        <table className="w-full text-sm text-gray-300">
          <thead>
            <tr className="border-b border-gray-800 text-left">
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id} className="border-b border-gray-800">
                <td>{u.email}</td>
                <td className={u.role === "ROLE_ADMIN" ? "text-yellow-400" : "text-blue-400"}>
                  {u.role.replace("ROLE_", "")}
                </td>
                <td className={u.enabled ? "text-green-400" : "text-red-400"}>
                  {u.enabled ? "Active" : "Disabled"}
                </td>
                <td>
                  <button
                    onClick={() => toggleUser(u.id)}
                    className={`px-3 py-1 rounded text-sm ${
                      u.enabled ? "bg-red-600" : "bg-green-600"
                    }`}
                  >
                    {u.enabled ? "Disable" : "Enable"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
};

export default AdminUsers;
