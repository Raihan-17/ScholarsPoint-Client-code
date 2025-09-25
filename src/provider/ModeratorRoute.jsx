import { useContext } from "react";
import { Navigate } from "react-router";
import { AuthContext } from "./AuthProvider";

const AdminRoute = ({ children }) => {
  const { user, userRole, loading } = useContext(AuthContext);

  if (loading) return <div className="flex justify-center p-8">Loading...</div>;

  if (user && userRole === "admin") {
    return children;
  }

  return <Navigate to="/dashboard" replace />;
};

export default AdminRoute;