import React from "react";
import { createRoot } from "react-dom/client";
import AppRouter from "./routes";

const container = document.getElementById("root");
if (container) {
  const root = createRoot(container);
  root.render(<AppRouter />);
}


