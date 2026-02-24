import { StrictMode } from 'react';
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { ErrorBoundary } from "./components/ErrorBoundary.tsx";
import "./index.css";
import { registerSimpleSW } from './lib/sw.ts';

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>
);

// Register a tiny service worker in production (use base path for GitHub Pages).
registerSimpleSW(import.meta.env.BASE_URL + 'sw.js');
  