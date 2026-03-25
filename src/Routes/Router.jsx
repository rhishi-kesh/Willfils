import React from "react";
import Home from "../Pages/home/Home";
import RootLayout from "../Layout/MainLayout";
import { createBrowserRouter } from "react-router-dom";
import Service from "../Pages/Service/Service";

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
      {
        // path: "/Service",
        index: true,
        element: <Service />,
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
