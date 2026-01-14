import { useNavigate, useLocation } from "react-router-dom";
import { getUserRole } from "../utils/jwtUtils";
import { toast } from "react-toastify";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  if (
    location.pathname.startsWith("/admin") ||
    location.pathname.startsWith("/user")
  ) {
    return null;
  }

  const token = localStorage.getItem("token");
  const role = token ? getUserRole() : null;

  const logout = () => {
    localStorage.removeItem("token");
    toast.success("Logged out successfully");
    navigate("/login", { replace: true });
  };

  if (!token) return null;

  return (
    <header className="fixed top-0 left-0 w-full bg-slate-900 shadow z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        <h1 className="text-xl font-bold text-white">Secure App</h1>

        <div className="flex items-center gap-4">
          <span className="text-green-400 font-semibold">
            {role === "ROLE_ADMIN" ? "ADMIN" : "USER"}
          </span>
          <button
            onClick={logout}
            className="bg-red-600 px-4 py-2 rounded hover:bg-red-700"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
