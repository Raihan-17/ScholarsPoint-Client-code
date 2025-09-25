import { useContext } from "react";
import { Navigate } from "react-router";
import { AuthContext } from "./AuthProvider";
// import { AuthContext } from "../provider/AuthProvider";

const AdminRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) return <p>Loading...</p>;

  if (user?.role === "admin") return children;

  return <Navigate to="/dashboard" />;
};

export default AdminRoute;
