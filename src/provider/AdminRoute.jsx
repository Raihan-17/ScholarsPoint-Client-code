import { useContext, useEffect, useState } from "react";
import { AuthContext } from "./AuthProvider";
import { Navigate } from "react-router";
import axios from "axios";

const AdminRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  const [role, setRole] = useState(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    if (user?.email) {
      axios
        .get(`${import.meta.env.VITE_API_URL}/users/${user.email}`)
        .then((res) => setRole(res.data.role))
        .catch(() => setRole("user"))
        .finally(() => setChecking(false));
    } else {
      setChecking(false);
    }
  }, [user?.email]);

  if (loading || checking) {
    return <div className="text-center p-10">Checking permissions...</div>;
  }

  if (user && role === "admin") {
    return children;
  }

  return <Navigate to="/" replace />;
};

export default AdminRoute;
