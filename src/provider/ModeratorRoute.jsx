import { useContext } from "react";
import { Navigate } from "react-router";
import { AuthContext } from "./AuthProvider";

const ModeratorRoute = ({ children }) => {
  const { user, userRole, loading } = useContext(AuthContext);

  if (loading) return <div>Loading...</div>;

  if (user && (userRole === "moderator" || userRole === "admin")) {
    return children;
  }

  return <Navigate to="/dashboard" replace />;
};

export default ModeratorRoute;
