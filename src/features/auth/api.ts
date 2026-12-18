import type { LoginValues } from "./schema";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
}

export interface LoginResponse {
  token: string;
  user: AuthUser;
}

export const DEMO_EMAIL = "demo@keel.dev";
export const DEMO_PASSWORD = "password123";

/**
 * Demo login. Replace the body with a real call, for example:
 * `return httpClient.post<LoginResponse>("/auth/login", values);`
 */
export async function loginRequest(
  values: LoginValues,
): Promise<LoginResponse> {
  await new Promise((resolve) => setTimeout(resolve, 500));

  if (values.email !== DEMO_EMAIL || values.password !== DEMO_PASSWORD) {
    throw new Error("Email or password is incorrect.");
  }

  return {
    token: "demo-token",
    user: {
      id: "user_demo",
      name: "Demo User",
      email: DEMO_EMAIL,
    },
  };
}
