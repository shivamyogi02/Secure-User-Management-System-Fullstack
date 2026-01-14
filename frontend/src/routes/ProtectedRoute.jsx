import { Navigate } from "react-router-dom";
import { getUserRole, isAuthenticated } from "../utils/jwtUtils";

const ProtectedRoute = ({ children, role }) => {
  const authenticated = isAuthenticated();
  const userRole = getUserRole();

  // Not logged in
  if (!authenticated) {
    return <Navigate to="/login" replace />;
  }

  // Logged in but wrong role
  if (role && userRole !== role) {
    if (userRole === "ROLE_ADMIN") {
      return <Navigate to="/admin" replace />;
    }
    if (userRole === "ROLE_USER") {
      return <Navigate to="/user" replace />;
    }
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
