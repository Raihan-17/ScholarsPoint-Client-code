import { createBrowserRouter } from "react-router";
import ErrorPage from "../Components/ErrorPage";
import HomeLayout from "../layouts/HomeLayout";
import Home from "../Components/Home";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../Components/Login";
import Register from "../Components/Register";
import PrivateRoute from "../provider/PrivateRoute";
import Profile from "../Components/Profile";
import DashboardLayout from "../layouts/DashboardLayout";
import DashboardHome from "../Components/Dashboard/DashboardHome";
import AddScholarship from "../Components/Dashboard/AddScholarship";
import MyScholarships from "../Components/Dashboard/MyScholarships";
import AppliedScholarships from "../Components/Dashboard/AppliedScholarships";
import AllScholarships from "../Components/AllScholarships";
import ScholarshipDetails from "../Components/ScholarshipDetails";
import Payment from "../Components/Payment/Payment";
import MyProfile from "../Components/Dashboard/MyProfile";
import MyApplications from "../Components/Dashboard/MyApplications";
import MyReviews from "../Components/Dashboard/MyReviews";
import ManageScholarships from "../Components/Dashboard/ManageScholarships";
import AllReviews from "../Components/Dashboard/AllReviews";
import AllApplications from "../Components/Dashboard/AllApplications";



const Router =createBrowserRouter([
{
 path: "/",
    element: <HomeLayout></HomeLayout> ,
    children:[

        {
        path:"/",
        element:<Home></Home>
      },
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
  path: "/payment/:id",   // id = scholarship id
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
    {
      index: true,
      element: <DashboardHome />,
    },
    {
      path: "add-scholarship",
      element: <AddScholarship />,
    },
    {
      path: "my-scholarships",
      element: <MyScholarships />,
    },
    {
      path: "applied",
      element: <AppliedScholarships />,
    },
     { path: "myprofile",
       element: <MyProfile /> },

    { path: "my-applications",
       element: <MyApplications /> },
    { path: "my-reviews",
       element: <MyReviews /> },

       { path: "manage-scholarships",
       element: <ManageScholarships /> },
       { path: "all-reviews",
       element: <AllReviews /> },
        { path: "all-applications",
       element: <AllApplications /> },
  ],

},


   {
    path: "/auth",
    element: <AuthLayout></AuthLayout>,
    children: [
      {
        path:"/auth/login",
        element: <Login></Login>,
      },
      {
        path: "/auth/register",
        element:<Register></Register>,
      },
       {
        path: "/auth/profile",
         element: (
          <PrivateRoute>
             <Profile></Profile>
          </PrivateRoute>
        )
        
      }
   
    ]
  }, 
       
  {
    path: "/*",
    element: <ErrorPage/> 
  }

]);

export default Router;