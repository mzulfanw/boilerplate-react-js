import { describe, expect, it } from "vitest";
import { DEMO_EMAIL, DEMO_PASSWORD, loginRequest } from "./api";

describe("loginRequest", () => {
  it("returns a token and user for the demo credentials", async () => {
    const result = await loginRequest({
      email: DEMO_EMAIL,
      password: DEMO_PASSWORD,
    });

    expect(result.token).toBeTruthy();
    expect(result.user.email).toBe(DEMO_EMAIL);
  });

  it("rejects wrong credentials", async () => {
    await expect(
      loginRequest({ email: DEMO_EMAIL, password: "wrong-password" }),
    ).rejects.toThrow("Email or password is incorrect.");
  });
});
