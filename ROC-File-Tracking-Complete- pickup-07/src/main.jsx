// Main responsibilities in this file:
// Handles global styles.
// Handles HTML root.
// Handles React root.
// Handles StrictMode.
// Handles App rendering.
// Handles frontend startup.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

// Mount the React application and enable development checks with StrictMode.
createRoot(document.getElementById("root")).render(
  // StrictMode reports common development problems.
  <StrictMode>
    <App />
  </StrictMode>,
);
