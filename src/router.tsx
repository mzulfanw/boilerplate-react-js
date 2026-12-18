import { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import App from "./App";
import { PageSkeleton } from "./components/layout/PageSkeleton";
import { RouteErrorBoundary } from "./components/RouteErrorBoundary";
import { RequireAuth } from "./features/auth/RequireAuth";

const FormPage = lazy(() =>
  import("./features/form/FormPage").then((m) => ({ default: m.FormPage })),
);
const NotFoundPage = lazy(() =>
  import("./components/layout/NotFoundPage").then((m) => ({
    default: m.NotFoundPage,
  })),
);
const LoginPage = lazy(() =>
  import("./features/auth/LoginPage").then((m) => ({ default: m.LoginPage })),
);
const AccountPage = lazy(() =>
  import("./features/auth/AccountPage").then((m) => ({
    default: m.AccountPage,
  })),
);

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/form",
    element: (
      <Suspense fallback={<PageSkeleton />}>
        <FormPage />
      </Suspense>
    ),
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/login",
    element: (
      <Suspense fallback={<PageSkeleton />}>
        <LoginPage />
      </Suspense>
    ),
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/account",
    element: (
      <RequireAuth>
        <Suspense fallback={<PageSkeleton />}>
          <AccountPage />
        </Suspense>
      </RequireAuth>
    ),
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "*",
    element: (
      <Suspense fallback={<PageSkeleton />}>
        <NotFoundPage />
      </Suspense>
    ),
    errorElement: <RouteErrorBoundary />,
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
