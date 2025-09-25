import React, { useContext, useState } from "react";
import { Outlet, NavLink } from "react-router";
import { AuthContext } from "../provider/AuthProvider";
import {
  FaHome,
  FaPlusCircle,
  FaList,
  FaUserGraduate,
  FaBars,
  FaTimes,
  FaStar,
} from "react-icons/fa";

const DashboardLayout = () => {
  const { user } = useContext(AuthContext);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 w-64 bg-blue-900 text-white flex flex-col p-5 transform transition-transform duration-300 z-40
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
      >
        {/* Mobile Sidebar Header */}
        <div className="flex justify-between items-center mb-6 lg:hidden">
          <h2 className="text-2xl font-bold">Dashboard</h2>
          <button
            className="text-white"
            onClick={() => setSidebarOpen(false)}
          >
            <FaTimes size={24} />
          </button>
        </div>

        {/* Desktop Sidebar Header */}
        <h2 className="text-2xl font-bold mb-6 hidden lg:block text-center">
          Dashboard
        </h2>

        <nav className="flex flex-col gap-3">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `flex items-center gap-2 px-4 py-2 rounded-lg ${
                isActive ? "bg-blue-700" : "hover:bg-blue-800"
              }`
            }
          >
            <FaHome /> Home
          </NavLink>

          <NavLink
            to="/dashboard/myprofile"
            className={({ isActive }) =>
              `flex items-center gap-2 px-4 py-2 rounded-lg ${
                isActive ? "bg-blue-700" : "hover:bg-blue-800"
              }`
            }
          >
             My Profile
          </NavLink>

          <NavLink
            to="/dashboard/my-applications"
            className={({ isActive }) =>
              `flex items-center gap-2 px-4 py-2 rounded-lg ${
                isActive ? "bg-blue-700" : "hover:bg-blue-800"
              }`
            }
          >
             My Applications
          </NavLink>

          <NavLink
            to="/dashboard/my-reviews"
            className={({ isActive }) =>
              `flex items-center gap-2 px-4 py-2 rounded-lg ${
                isActive ? "bg-blue-700" : "hover:bg-blue-800"
              }`
            }
          >
            <FaStar /> My Reviews
          </NavLink>

             <NavLink
            to="/dashboard/manage-scholarships"
            className={({ isActive }) =>
              `flex items-center gap-2 px-4 py-2 rounded-lg ${
                isActive ? "bg-blue-700" : "hover:bg-blue-800"
              }`
            }
          >
            <FaStar /> Manage Scholarships
          </NavLink>

           <NavLink
            to="/dashboard/all-reviews"
            className={({ isActive }) =>
              `flex items-center gap-2 px-4 py-2 rounded-lg ${
                isActive ? "bg-blue-700" : "hover:bg-blue-800"
              }`
            }
          >
            <FaStar /> All Reviews
          </NavLink>

          <NavLink
            to="/dashboard/all-applications"
            className={({ isActive }) =>
              `flex items-center gap-2 px-4 py-2 rounded-lg ${
                isActive ? "bg-blue-700" : "hover:bg-blue-800"
              }`
            }
          >
            <FaStar /> All Applications
          </NavLink>

          <NavLink
            to="/dashboard/add-scholarship"
            className={({ isActive }) =>
              `flex items-center gap-2 px-4 py-2 rounded-lg ${
                isActive ? "bg-blue-700" : "hover:bg-blue-800"
              }`
            }
          >
            <FaPlusCircle /> Add Scholarship
          </NavLink>

          <NavLink
            to="/dashboard/my-scholarships"
            className={({ isActive }) =>
              `flex items-center gap-2 px-4 py-2 rounded-lg ${
                isActive ? "bg-blue-700" : "hover:bg-blue-800"
              }`
            }
          >
            <FaList /> My Scholarships
          </NavLink>

          <NavLink
            to="/dashboard/applied"
            className={({ isActive }) =>
              `flex items-center gap-2 px-4 py-2 rounded-lg ${
                isActive ? "bg-blue-700" : "hover:bg-blue-800"
              }`
            }
          >
            <FaUserGraduate /> Applied Scholarships
          </NavLink>
        </nav>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Main Content */}
      <div
        className={`flex-1 flex flex-col bg-gray-100 min-h-screen transition-all duration-300 
        ${sidebarOpen ? "blur-sm lg:blur-0" : ""} lg:ml-64`}
      >
        {/* Top bar for mobile */}
        <header className="lg:hidden flex items-center justify-between bg-white shadow p-4">
          <button
            onClick={() => setSidebarOpen(true)}
            className="text-blue-900"
          >
            <FaBars size={24} />
          </button>
          <h1 className="text-xl font-bold text-blue-900">Dashboard</h1>
          <img
            src={user?.photoURL || "https://i.ibb.co/s3H1Ff8/default-avatar.png"}
            alt="User"
            className="w-8 h-8 rounded-full border-2 border-blue-900"
          />
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6">
          <h1 className="text-2xl font-bold text-blue-900 mb-4">
            Welcome, {user?.displayName || "User"} 👋
          </h1>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
