import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { submitApplication } from "./api";
import { FormPage } from "./FormPage";

vi.mock("./api", () => ({
  submitApplication: vi.fn(),
}));

const mockedSubmit = vi.mocked(submitApplication);

function renderPage() {
  const queryClient = new QueryClient({
    defaultOptions: { mutations: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={["/form"]}>
        <FormPage />
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe("FormPage", () => {
  beforeEach(() => {
    mockedSubmit.mockReset();
  });

  it("shows validation errors when submitted empty", async () => {
    const user = userEvent.setup();
    renderPage();

    await user.click(screen.getByRole("button", { name: "Submit" }));

    expect(
      await screen.findByText("Name must be at least 2 characters."),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Enter a valid email address."),
    ).toBeInTheDocument();
    expect(
      screen.getByText("You must accept the terms to continue."),
    ).toBeInTheDocument();
    expect(mockedSubmit).not.toHaveBeenCalled();
  });

  it("submits valid values through the mutation", async () => {
    const user = userEvent.setup();
    mockedSubmit.mockResolvedValue({
      id: "app_1",
      name: "Ada Lovelace",
      email: "ada@example.com",
      role: "frontend",
      team: "platform",
      experience: "senior",
      note: "",
      newsletter: false,
      terms: true,
    });
    renderPage();

    await user.type(screen.getByLabelText("Full name"), "Ada Lovelace");
    await user.type(screen.getByLabelText("Email"), "ada@example.com");

    await user.click(screen.getByLabelText("Role"));
    await user.click(screen.getByRole("option", { name: "Frontend engineer" }));

    await user.click(screen.getByLabelText("Team"));
    await user.click(screen.getByRole("option", { name: "Platform" }));

    await user.click(screen.getByLabelText("Senior (5+ years)"));
    await user.click(screen.getByLabelText("I agree to the terms"));

    await user.click(screen.getByRole("button", { name: "Submit" }));

    await waitFor(() => {
      expect(mockedSubmit).toHaveBeenCalledTimes(1);
    });
    expect(mockedSubmit.mock.calls[0]?.[0]).toEqual({
      name: "Ada Lovelace",
      email: "ada@example.com",
      role: "frontend",
      team: "platform",
      experience: "senior",
      note: "",
      newsletter: false,
      terms: true,
    });
  });
});
