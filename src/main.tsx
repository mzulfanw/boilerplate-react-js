import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { queryClient } from "./lib/queryClient.ts";
import { QueryClientProvider } from "@tanstack/react-query";
import { RootErrorBoundary } from "./components/RootErrorBoundary.tsx";
import { AppRouter } from "./router.tsx";
import { ThemeProvider, CssBaseline } from "@mui/material";
import theme from "./config/theme.ts";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RootErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <AppRouter />
        </ThemeProvider>
      </QueryClientProvider>
    </RootErrorBoundary>
  </StrictMode>
);
