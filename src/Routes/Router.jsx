import React from "react";
import Home from "../Pages/home/Home";
import RootLayout from "../Layout/MainLayout";
import { createBrowserRouter } from "react-router-dom";
import Service from "../Pages/Service/Service";
import About from "../Pages/About/About";
import Blog from "../Pages/Blog/Blog";
import Contact from "../Pages/Contact/Contact";

const router = createBrowserRouter([
  // Main layout
  {
    path: "/",
    element: <RootLayout />,
    children: [
      // {
      //   index: true,
      //   element: <Home />,
      // },
      // {
      //   // path: "/Service",
      //   index: true,
      //   element: <Service />,
      // },
      // {
      //   // path: "/Service",
      //   index: true,
      //   element: <About />,
      // },
      // {
      //   // path: "/Service",
      //   index: true,
      //   element: <Blog />,
      // },
      {
        // path: "/Service",
        index: true,
        element: <Contact />,
      },
    ],
  },
  // 404
  {
    path: "*",
    element: <h1>404 - Page Not Found</h1>,
  },
]);

export default router;
