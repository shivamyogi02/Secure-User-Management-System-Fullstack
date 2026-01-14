import { NavLink, useNavigate } from "react-router-dom";
import { FaHome, FaUsers, FaSignOutAlt } from "react-icons/fa";
import { toast } from "react-toastify";

const baseStyle =
  "block px-4 py-2 rounded-md text-sm transition flex items-center gap-3";

const AdminSidebar = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    toast.success("Logged out successfully");
    navigate("/login", { replace: true });
  };

  return (
    <>
      <NavLink
        to="/admin"
        end
        className={({ isActive }) =>
          `${baseStyle} ${
            isActive
              ? "bg-green-600 text-white"
              : "text-gray-400 hover:bg-gray-800 hover:text-white"
          }`
        }
      >
        <FaHome /> Dashboard
      </NavLink>

      <NavLink
        to="/admin/users"
        className={({ isActive }) =>
          `${baseStyle} ${
            isActive
              ? "bg-green-600 text-white"
              : "text-gray-400 hover:bg-gray-800 hover:text-white"
          }`
        }
      >
        <FaUsers /> Users
      </NavLink>

      {/* LOGOUT */}
      <button
        onClick={logout}
        className="mt-auto px-4 py-2 text-sm text-red-400 hover:bg-red-600 hover:text-white rounded-md flex items-center gap-3"
      >
        <FaSignOutAlt /> Logout
      </button>
    </>
  );
};

export default AdminSidebar;
