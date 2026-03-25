import React from "react";
import Home from "../Pages/home/Home";
import RootLayout from "../Layout/MainLayout";
import { createBrowserRouter } from "react-router-dom";
import Service from "../Pages/Service/Service";
import About from "../Pages/About/About";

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
      {
        // path: "/Service",
        index: true,
        element: <About />,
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
