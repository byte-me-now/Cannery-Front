import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Toaster } from "react-hot-toast";

import "./styles/index.css";

import "./lib/sentry.ts";
import "src/shared/i18n/index.ts";
import AppRouter from "src/app/providers/router/ui/AppRouter.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AppRouter />

    <Toaster
      position={"top-right"}
      toastOptions={{
        style: {
          background: "#16181d",
          color: "#f3f4f6",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: "16px",
        },
      }}
    />
  </StrictMode>,
);
