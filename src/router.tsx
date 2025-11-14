import { createBrowserRouter, RouterProvider } from "react-router";
import App from "./App";
import { RouteErrorBoundary } from "./components/RouteErrorBoundary";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <RouteErrorBoundary />,
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
