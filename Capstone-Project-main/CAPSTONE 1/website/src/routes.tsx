import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Payment from "./pages/Payment";
import Dashboard from "./pages/Dashboard";

const router = createBrowserRouter([
  { path: "/payment", element: <Payment /> },
  { path: "/dashboard", element: <Dashboard /> },
]);

export default function AppRouter(): JSX.Element {
  return <RouterProvider router={router} />;
}


