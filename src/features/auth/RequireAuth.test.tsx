import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router";
import { describe, expect, it } from "vitest";
import { RequireAuth } from "./RequireAuth";
import { useAuthStore } from "./store";

function renderRoutes() {
  return render(
    <MemoryRouter initialEntries={["/account"]}>
      <Routes>
        <Route path="/login" element={<p>Login page</p>} />
        <Route
          path="/account"
          element={
            <RequireAuth>
              <p>Account page</p>
            </RequireAuth>
          }
        />
      </Routes>
    </MemoryRouter>,
  );
}

describe("RequireAuth", () => {
  it("redirects to /login when there is no token", () => {
    renderRoutes();

    expect(screen.getByText("Login page")).toBeInTheDocument();
    expect(screen.queryByText("Account page")).not.toBeInTheDocument();
  });

  it("renders the children when a token exists", () => {
    useAuthStore
      .getState()
      .login({ id: "user_demo", name: "Demo", email: "demo@keel.dev" }, "t");

    renderRoutes();

    expect(screen.getByText("Account page")).toBeInTheDocument();
  });
});
