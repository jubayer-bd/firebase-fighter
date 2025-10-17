// src/Router/Routes.jsx (example file)

import { createBrowserRouter } from "react-router";
import MainLayout from "../Layout/MainLayout.jsx";
import About from "../Pages/AboutUs.jsx";
import Homepage from "../Pages/Homepage.jsx"; // ✅ corrected path
import Profile from "../Pages/Profile.jsx"; // ✅ corrected path
import Signup from "../Pages/SignUp.jsx";
import Signin from "../Pages/Signin.jsx";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />, // ✅ use 'element' not 'Component'
    children: [
      {
        index: true,
        element: <Homepage />,
      },
      {
        path: "about-us",
        element: <About />,
      },
      {
        path: "profile",
        element: <Profile />,
      },
      {
        path: "signup",
        element: <Signup />,
      },
      {
        path: "signin",
        element: <Signin />,
      },
    ],
  },
]);
