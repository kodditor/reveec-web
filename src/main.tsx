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
      <div className="grid min-h-screen place-items-center bg-[#efe7d8] text-stone-700">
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
