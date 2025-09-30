
import React, { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

const ROLE_OPTIONS = ["user", "moderator", "admin"];

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [filterRole, setFilterRole] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");
      console.log("🔄 Fetching users from:", `${import.meta.env.VITE_API_URL}/users`);
      
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/users`);
      // console.log(" Users fetched:", res.data);
      setUsers(res.data || []);
    } catch (err) {
      console.error("❌ Failed to fetch users:", err);
      setError("Failed to load users. Check console for details.");
      Swal.fire("Error", "Failed to load users", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Update role
  const updateRole = async (userId, newRole) => {
    try {
      const confirm = await Swal.fire({
        title: "Change role?",
        text: `Change role to "${newRole}"?`,
        icon: "question",
        showCancelButton: true,
      });
      if (!confirm.isConfirmed) return;

      await axios.patch(`${import.meta.env.VITE_API_URL}/users/${userId}`, { role: newRole });

      // Update locally
      setUsers(prev => prev.map(u => u._id === userId ? { ...u, role: newRole } : u));
      Swal.fire("Updated", "User role updated", "success");
    } catch (err) {
      console.error("Update role error:", err);
      Swal.fire("Error", "Failed to update role", "error");
    }
  };

  // Delete user
  const deleteUser = async (userId, userEmail) => {
    const confirm = await Swal.fire({
      title: "Delete user?",
      html: `<p>Delete user <strong>${userEmail}</strong>?</p>`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
    });
    if (!confirm.isConfirmed) return;

    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/users/${userId}`);
      setUsers(prev => prev.filter(u => u._id !== userId));
      Swal.fire("Deleted", "User removed", "success");
    } catch (err) {
      console.error("Delete user error:", err);
      Swal.fire("Error", "Failed to delete user", "error");
    }
  };

  // Filter and sort users
  const processedUsers = users
    .filter(user => filterRole === "all" || user.role === filterRole)
    .sort((a, b) => {
      switch (sortBy) {
        case "oldest":
          return new Date(a.createdAt) - new Date(b.createdAt);
        case "name-asc":
          return (a.name || "").localeCompare(b.name || "");
        case "name-desc":
          return (b.name || "").localeCompare(a.name || "");
        default: // newest
          return new Date(b.createdAt) - new Date(a.createdAt);
      }
    });

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-blue-900">Manage Users</h2>
        
        <div className="flex gap-3 items-center">
          <select
            value={filterRole}
            onChange={(e) => setFilterRole(e.target.value)}
            className="border px-3 py-2 rounded"
          >
            <option value="all">All Roles</option>
            <option value="user">User</option>
            <option value="moderator">Moderator</option>
            <option value="admin">Admin</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border px-3 py-2 rounded"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="name-asc">Name A-Z</option>
            <option value="name-desc">Name Z-A</option>
          </select>

          <button
            onClick={fetchUsers}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Refresh
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <div className="bg-white shadow rounded p-4">
        {loading ? (
          <div className="flex justify-center items-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <span className="ml-2">Loading users...</span>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="text-left p-3 font-semibold">Name</th>
                  <th className="text-left p-3 font-semibold">Email</th>
                  <th className="text-left p-3 font-semibold">Role</th>
                  <th className="text-left p-3 font-semibold">Joined</th>
                  <th className="text-left p-3 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {processedUsers.map((user) => (
                  <tr key={user._id} className="border-t hover:bg-gray-50">
                    <td className="p-3">
                      <div className="flex items-center gap-3">
                        <img 
                          src={user.photo || "https://i.ibb.co/s3H1Ff8/default-avatar.png"} 
                          alt={user.name} 
                          className="w-8 h-8 rounded-full"
                        />
                        {user.name || "No Name"}
                      </div>
                    </td>
                    <td className="p-3">{user.email}</td>
                    <td className="p-3">
                      <select
                        value={user.role || "user"}
                        onChange={(e) => updateRole(user._id, e.target.value)}
                        className="border px-3 py-1 rounded"
                      >
                        {ROLE_OPTIONS.map(role => (
                          <option key={role} value={role}>
                            {role}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="p-3">
                      {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "-"}
                    </td>
                    <td className="p-3">
                      <button
                        onClick={() => deleteUser(user._id, user.email)}
                        className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                        disabled={user.email === "admin@gmail.com" || user.email === "moderator@gmail.com"}
                        title={user.email === "admin@gmail.com" || user.email === "moderator@gmail.com" ? "Cannot delete default accounts" : ""}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
                
                {processedUsers.length === 0 && (
                  <tr>
                    <td className="p-4 text-center text-gray-500" colSpan={5}>
                      {users.length === 0 ? "No users found in database" : "No users match your filters"}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

     
    </div>
  );
};

export default ManageUsers;