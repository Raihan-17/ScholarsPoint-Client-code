import React, { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

const ROLE_OPTIONS = ["user", "moderator", "admin"];

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [filterRole, setFilterRole] = useState("all");
  const [sortBy, setSortBy] = useState("newest"); // newest, oldest, name-asc, name-desc
  const [loading, setLoading] = useState(false);

  const fetchUsers = async (serverRole = null) => {
    try {
      setLoading(true);
      const roleQuery = serverRole ? `?role=${serverRole}` : "";
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/users${roleQuery}`);
      setUsers(res.data || []);
    } catch (err) {
      console.error("Failed to fetch users:", err);
      Swal.fire("Error", "Failed to load users", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // fetch all users on mount
    fetchUsers();
  }, []);

  // client-side filtering + sorting
  const processedUsers = () => {
    let list = Array.isArray(users) ? [...users] : [];

    if (filterRole !== "all") {
      list = list.filter((u) => (u.role || "user") === filterRole);
    }

    switch (sortBy) {
      case "oldest":
        list.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        break;
      case "name-asc":
        list.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
        break;
      case "name-desc":
        list.sort((a, b) => (b.name || "").localeCompare(a.name || ""));
        break;
      default: // newest
        list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    return list;
  };

  // update role (PATCH)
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

      // optimistic update locally
      setUsers((prev) => prev.map((u) => (u._id === userId ? { ...u, role: newRole } : u)));
      Swal.fire("Updated", "User role updated", "success");
    } catch (err) {
      console.error("Update role error:", err);
      Swal.fire("Error", "Failed to update role", "error");
    }
  };

  // delete user
  const deleteUser = async (userId, userEmail) => {
    const confirm = await Swal.fire({
      title: "Delete user?",
      html: `<p>Delete user <strong>${userEmail}</strong>?</p>`,
      icon: "warning",
      showCancelButton: true,
    });
    if (!confirm.isConfirmed) return;

    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/users/${userId}`);
      setUsers((prev) => prev.filter((u) => u._id !== userId));
      Swal.fire("Deleted", "User removed", "success");
    } catch (err) {
      console.error("Delete user error:", err);
      Swal.fire("Error", "Failed to delete user", "error");
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Manage Users</h2>

        <div className="flex gap-3 items-center">
          <select
            value={filterRole}
            onChange={(e) => {
              const val = e.target.value;
              setFilterRole(val);
              // optionally ask server for filtered list:
              // if you want server-side filtering call fetchUsers(val === 'all' ? null : val)
            }}
            className="border px-3 py-1 rounded"
            title="Filter by role"
          >
            <option value="all">All roles</option>
            <option value="user">User</option>
            <option value="moderator">Moderator</option>
            <option value="admin">Admin</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border px-3 py-1 rounded"
            title="Sort"
          >
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
            <option value="name-asc">Name A → Z</option>
            <option value="name-desc">Name Z → A</option>
          </select>

          <button
            onClick={() => fetchUsers()} 
            className="bg-blue-600 text-white px-3 py-1 rounded"
            title="Refresh"
          >
            Refresh
          </button>
        </div>
      </div>

      <div className="bg-white shadow rounded p-4">
        {loading ? (
          <div>Loading users...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="text-left p-2">Name</th>
                  <th className="text-left p-2">Email</th>
                  <th className="text-left p-2">Role</th>
                  <th className="text-left p-2">Joined</th>
                  <th className="text-left p-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {processedUsers().map((u) => (
                  <tr key={u._id} className="border-t">
                    <td className="p-2">{u.name || "-"}</td>
                    <td className="p-2">{u.email}</td>
                    <td className="p-2">
                      <select
                        value={u.role || "user"}
                        onChange={(e) => updateRole(u._id, e.target.value)}
                        className="border px-2 py-1 rounded"
                      >
                        {ROLE_OPTIONS.map((r) => (
                          <option key={r} value={r}>
                            {r}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="p-2">
                      {u.createdAt ? new Date(u.createdAt).toLocaleDateString() : "-"}
                    </td>
                    <td className="p-2">
                      <button
                        onClick={() => deleteUser(u._id, u.email)}
                        className="bg-red-600 text-white px-3 py-1 rounded"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
                {processedUsers().length === 0 && (
                  <tr>
                    <td className="p-4" colSpan={5}>
                      No users found.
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
