// // import { jwtDecode } from "jwt-decode";
// // import { useNavigate } from "react-router-dom";
// // import { FaArrowLeft, FaUserCircle } from "react-icons/fa";

// // const UserProfile = () => {
// //   const navigate = useNavigate();
// //   const token = localStorage.getItem("token");
// //   const user = token ? jwtDecode(token) : null;

// //   return (
// //     <div className="max-w-3xl mx-auto">
// //       {/* Back Button */}
// //       <button
// //         onClick={() => navigate("/user")}
// //         className="flex items-center gap-2 text-sm text-gray-400 hover:text-white mb-6"
// //       >
// //         <FaArrowLeft /> Back to Dashboard
// //       </button>

// //       {/* Profile Card */}
// //       <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 shadow-lg">
// //         {/* Header */}
// //         <div className="flex items-center gap-6 mb-8">
// //           <FaUserCircle className="text-6xl text-blue-500" />

// //           <div>
// //             <h1 className="text-2xl font-semibold text-white">
// //               {user?.name || "User"}
// //             </h1>
// //             <p className="text-gray-400 text-sm">
// //               {user?.sub || user?.email}
// //             </p>
// //           </div>
// //         </div>

// //         {/* Profile Info Grid */}
// //         <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
// //           <div className="bg-gray-800 rounded-xl p-4">
// //             <p className="text-gray-400 text-sm">Full Name</p>
// //             <p className="text-white font-medium mt-1">
// //               {user?.name || "Not Available"}
// //             </p>
// //           </div>

// //           <div className="bg-gray-800 rounded-xl p-4">
// //             <p className="text-gray-400 text-sm">Email</p>
// //             <p className="text-white font-medium mt-1">
// //               {user?.sub || user?.email}
// //             </p>
// //           </div>

// //           <div className="bg-gray-800 rounded-xl p-4">
// //             <p className="text-gray-400 text-sm">Role</p>
// //             <p className="text-green-400 font-semibold mt-1">
// //               {user?.role || user?.roles?.[0]}
// //             </p>
// //           </div>

// //           <div className="bg-gray-800 rounded-xl p-4">
// //             <p className="text-gray-400 text-sm">Account Status</p>
// //             <p className="text-green-400 font-semibold mt-1">
// //               Active
// //             </p>
// //           </div>
// //         </div>

// //         {/* Footer */}
// //         <div className="mt-8 text-right text-xs text-gray-500">
// //           Last login: Just now
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default UserProfile;
// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import DashboardLayout from "../layouts/DashboardLayout";
// import UserSidebar from "../components/UserSidebar";
// import { getToken } from "../utils/jwtUtils";
// import { toast } from "react-toastify";

// const UserProfile = () => {
//   const [profile, setProfile] = useState(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     fetch("http://localhost:8080/api/user/profile", {
//       headers: {
//         Authorization: `Bearer ${getToken()}`
//       }
//     })
//       .then(res => res.json())
//       .then(data => setProfile(data))
//       .catch(() => toast.error("Failed to load profile"));
//   }, []);

//   if (!profile) {
//     return (
//       <DashboardLayout sidebar={<UserSidebar />}>
//         <p className="text-gray-400">Loading profile...</p>
//       </DashboardLayout>
//     );
//   }

//   return (
//     <DashboardLayout sidebar={<UserSidebar />}>
//       <div className="max-w-2xl mx-auto bg-gray-900 border border-gray-800 rounded-2xl p-8">
        
//         {/* Avatar */}
//         <div className="flex justify-center mb-6">
//           <div className="w-20 h-20 rounded-full bg-blue-600 flex items-center justify-center text-3xl font-bold">
//             {profile.name?.charAt(0).toUpperCase()}
//           </div>
//         </div>

//         {/* Info */}
//         <h2 className="text-2xl font-semibold text-center mb-2">
//           {profile.name}
//         </h2>
//         <p className="text-gray-400 text-center mb-6">
//           {profile.email}
//         </p>

//         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
//           <div className="bg-gray-800 p-4 rounded-lg">
//             <p className="text-sm text-gray-400">Role</p>
//             <p className="text-green-400 font-semibold">{profile.role}</p>
//           </div>

//           <div className="bg-gray-800 p-4 rounded-lg">
//             <p className="text-sm text-gray-400">Phone</p>
//             <p className="text-white">{profile.phone || "Not provided"}</p>
//           </div>

//           <div className="bg-gray-800 p-4 rounded-lg">
//             <p className="text-sm text-gray-400">Account Status</p>
//             <p className="text-green-400 font-semibold">Active</p>
//           </div>

//           <div className="bg-gray-800 p-4 rounded-lg">
//             <p className="text-sm text-gray-400">Last Login</p>
//             <p className="text-white">Just now</p>
//           </div>
//         </div>

//         {/* Actions */}
//         <div className="flex justify-between">
//           <button
//             onClick={() => navigate("/user")}
//             className="bg-gray-700 px-4 py-2 rounded hover:bg-gray-600"
//           >
//             ← Back to Dashboard
//           </button>

//           <button
//             onClick={() => {
//               localStorage.removeItem("token");
//               toast.success("Logged out");
//               navigate("/login");
//             }}
//             className="bg-red-600 px-4 py-2 rounded hover:bg-red-700"
//           >
//             Logout
//           </button>
//         </div>
//       </div>
//     </DashboardLayout>
//   );
// };

// export default UserProfile;
import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import UserSidebar from "../components/UserSidebar";
import { toast } from "react-toastify";

const UserProfile = () => {
  const [profile, setProfile] = useState(null);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "" });

  const token = localStorage.getItem("token");

  const fetchProfile = async () => {
    const res = await fetch("http://localhost:8080/api/user/profile", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setProfile(data);
    setForm({ name: data.name, phone: data.phone });
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const saveProfile = async () => {
    if (form.name.length < 3) {
      toast.error("Name must be at least 3 characters");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      toast.error("Invalid phone number");
      return;
    }

    await fetch("http://localhost:8080/api/user/profile", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(form),
    });

    toast.success("Profile updated");
    setEditing(false);
    fetchProfile();
  };

  if (!profile) {
    return (
      <DashboardLayout sidebar={<UserSidebar />}>
        <p className="text-gray-400">Loading profile...</p>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout sidebar={<UserSidebar />}>
      <div className="max-w-xl bg-gray-900 border border-gray-800 rounded-xl p-6">
        <h1 className="text-2xl font-semibold text-white mb-6">
          My Profile 👤
        </h1>

        {/* EMAIL */}
        <div className="mb-4">
          <label className="text-sm text-gray-400">Email</label>
          <input
            value={profile.email}
            disabled
            className="w-full p-2 bg-gray-800 rounded mt-1"
          />
        </div>

        {/* ROLE */}
        <div className="mb-4">
          <label className="text-sm text-gray-400">Role</label>
          <input
            value={profile.role}
            disabled
            className="w-full p-2 bg-gray-800 rounded mt-1"
          />
        </div>

        {/* NAME */}
        <div className="mb-4">
          <label className="text-sm text-gray-400">Name</label>
          <input
            value={editing ? form.name : profile.name}
            disabled={!editing}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full p-2 bg-gray-800 rounded mt-1"
          />
        </div>

        {/* PHONE */}
        <div className="mb-4">
          <label className="text-sm text-gray-400">Phone</label>
          <input
            value={editing ? form.phone : profile.phone}
            disabled={!editing}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full p-2 bg-gray-800 rounded mt-1"
          />
        </div>

        {/* ACTIONS */}
        {!editing ? (
          <button
            onClick={() => setEditing(true)}
            className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700"
          >
            Edit Profile
          </button>
        ) : (
          <div className="flex gap-4">
            <button
              onClick={saveProfile}
              className="bg-green-600 px-4 py-2 rounded hover:bg-green-700"
            >
              Save
            </button>
            <button
              onClick={() => {
                setEditing(false);
                setForm({ name: profile.name, phone: profile.phone });
              }}
              className="bg-gray-600 px-4 py-2 rounded hover:bg-gray-700"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default UserProfile;
