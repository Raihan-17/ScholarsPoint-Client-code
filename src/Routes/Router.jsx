import { createBrowserRouter } from "react-router";
import ErrorPage from "../Components/ErrorPage";
import HomeLayout from "../layouts/HomeLayout";
import Home from "../Components/Home";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../Components/Login";
import Register from "../Components/Register";
import PrivateRoute from "../provider/PrivateRoute";
import AdminRoute from "../provider/AdminRoute";
import ModeratorRoute from "../provider/ModeratorRoute";
import DashboardLayout from "../layouts/DashboardLayout";
import DashboardHome from "../Components/Dashboard/DashboardHome";
import AddScholarship from "../Components/Dashboard/AddScholarship";
import AllScholarships from "../Components/AllScholarships";
import ScholarshipDetails from "../Components/ScholarshipDetails";
import Payment from "../Components/Payment/Payment";
import MyProfile from "../Components/Dashboard/MyProfile";
import MyApplications from "../Components/Dashboard/MyApplications";
import MyReviews from "../Components/Dashboard/MyReviews";
import ManageScholarships from "../Components/Dashboard/ManageScholarships";
import AllReviews from "../Components/Dashboard/AllReviews";
import AllApplications from "../Components/Dashboard/AllApplications";
import ManageUsers from "../Components/Dashboard/ManageUsers";
import AdminAnalytics from "../Components/Dashboard/AdminAnalytics";

const Router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout />,
    children: [
      { path: "/", element: <Home /> },
      {
        path: "/scholarships",
        element: (
          <PrivateRoute>
            <AllScholarships />
          </PrivateRoute>
        )
      },
      {
        path: "/scholarships/:id",
        element: (
          <PrivateRoute>
            <ScholarshipDetails />
          </PrivateRoute>
        )
      },
      {
        path: "/payment/:id",
        element: (
          <PrivateRoute>
            <Payment />
          </PrivateRoute>
        )
      },
    ]
  },
  {
    path: "/dashboard",
    element: (
      <PrivateRoute>
        <DashboardLayout />
      </PrivateRoute>
    ),
    children: [
      { index: true, element: <DashboardHome /> },
      
      // ✅ User Routes (All authenticated users)
      { path: "myprofile", element: <MyProfile /> },
      { path: "my-applications", element: <MyApplications /> },
      { path: "my-reviews", element: <MyReviews /> },
      
      // ✅ Moderator Routes (Moderator + Admin)
      { 
        path: "manage-scholarships", 
        element: (
          <ModeratorRoute>
            <ManageScholarships />
          </ModeratorRoute>
        ) 
      },
      { 
        path: "all-reviews", 
        element: (
          <ModeratorRoute>
            <AllReviews />
          </ModeratorRoute>
        ) 
      },
      { 
        path: "all-applications", 
        element: (
          <ModeratorRoute>
            <AllApplications />
          </ModeratorRoute>
        ) 
      },
      { 
        path: "add-scholarship", 
        element: (
          <ModeratorRoute>
            <AddScholarship />
          </ModeratorRoute>
        ) 
      },
      
      // ✅ Admin Only Routes
      { 
        path: "manage-users", 
        element: (
          <AdminRoute>
            <ManageUsers />
          </AdminRoute>
        ) 
      },
       { 
        path: "analytics", 
        element: (
          <AdminRoute>
            <AdminAnalytics />
          </AdminRoute>
        ) 
      },

    ],
  },
  {
    path: "/auth",
    element: <AuthLayout />,
    children: [
      { path: "/auth/login", element: <Login /> },
      { path: "/auth/register", element: <Register /> },
    ]
  },
  { path: "/*", element: <ErrorPage /> }
]);

export default Router;