import { Navigate } from "react-router-dom";
import { getUserRole, isAuthenticated } from "../utils/jwtUtils";

const ProtectedRoute = ({ children, role }) => {
  const authenticated = isAuthenticated();
  const userRole = getUserRole();

  if (!authenticated) {
    return <Navigate to="/login" replace />;
  }

  if (role && userRole !== role) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
