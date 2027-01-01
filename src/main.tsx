import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "@fontsource-variable/newsreader";
import { RouterProvider } from "@tanstack/react-router";
import { StrictMode, useMemo } from "react";
import { createRoot } from "react-dom/client";
import { AppAuthProvider, useRouterAuth } from "@/lib/auth/AuthProvider";
import { createAppRouter } from "./router";
import "./styles.css";

function App() {
  const auth = useRouterAuth();
  const router = useMemo(() => createAppRouter(), []);

  if (!auth.isLoaded) {
    return (
      <div className="grid min-h-screen place-items-center bg-paper text-muted">
        Loading session…
      </div>
    );
  }

  return <RouterProvider router={router} context={{ auth }} />;
}

const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error("Root element #root not found");
}

createRoot(rootElement).render(
  <StrictMode>
    <AppAuthProvider>
      <App />
    </AppAuthProvider>
  </StrictMode>,
);
