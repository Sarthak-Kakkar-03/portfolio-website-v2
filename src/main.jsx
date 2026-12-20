import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/schibsted-grotesk";
import "./styles/index.css";
import App from "./App.jsx";

// The theme class is set before first paint by the inline script in
// index.html; useTheme() keeps it in sync afterwards.
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
