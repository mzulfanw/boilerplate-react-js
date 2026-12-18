import { QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Toaster } from "sonner";
import { RootErrorBoundary } from "./components/RootErrorBoundary.tsx";
import { queryClient } from "./lib/queryClient.ts";
import { AppRouter } from "./router.tsx";
import "./index.css";

const container = document.getElementById("root");
if (!container) {
  throw new Error('Root element "#root" not found');
}

createRoot(container).render(
  <StrictMode>
    <RootErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <AppRouter />
        <Toaster position="top-center" richColors closeButton />
      </QueryClientProvider>
    </RootErrorBoundary>
  </StrictMode>,
);
