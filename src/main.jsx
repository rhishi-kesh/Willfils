import React from "react";
import { createRoot } from 'react-dom/client'
import { RouterProvider } from "react-router-dom";
import './index.css';
import router from "./Routes/Router";
const queryClient = new QueryClient();
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ToastContainer } from "react-toastify";

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
        <ToastContainer />
      </QueryClientProvider>
  </React.StrictMode>,
)

