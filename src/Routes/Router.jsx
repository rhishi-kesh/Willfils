import React from "react";
import Home from "../Pages/home/Home";
import RootLayout from "../Layout/MainLayout";
import { createBrowserRouter } from "react-router-dom";
import Service from "../Pages/Service/Service";
import About from "../Pages/About/About";
import Blog from "../Pages/Blog/Blog";
import Contact from "../Pages/Contact/Contact";
import SOCService from "../Pages/SOCService/SOCService";
import SecurityService from "../Pages/SecurityService/SecurityService";
import DevOpsConsultingService from "../Pages/DevOpsConsultingService/DevOpsConsultingService";
import AIPoweredService from "../Pages/AIPoweredService/AIPoweredService";
import Partner from "../Pages/Partner/Partner";

const router = createBrowserRouter([
  // Main layout
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/service",
        element: <Service />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/blogs",
        element: <Blog />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/partner",
        element: <Partner />,
      },
      {
        path: "/service/ai-powered",
        element: <AIPoweredService />,
      },
      {
        path: "/service/devops-consulting",
        element: <DevOpsConsultingService />,
      },
      {
        path: "/service/security",
        element: <SecurityService />,
      },
      {
        path: "/service/soc",
        element: <SOCService />,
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
