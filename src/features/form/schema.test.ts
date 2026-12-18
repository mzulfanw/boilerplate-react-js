import { describe, expect, it } from "vitest";
import { applicationDefaults, applicationSchema } from "./schema";

describe("applicationSchema", () => {
  it("accepts a valid application", () => {
    const result = applicationSchema.safeParse({
      ...applicationDefaults,
      name: "Ada Lovelace",
      email: "ada@example.com",
      role: "frontend",
      team: "platform",
      experience: "senior",
      note: "Hello",
      newsletter: true,
      terms: true,
    });

    expect(result.success).toBe(true);
  });

  it("rejects empty required fields", () => {
    const result = applicationSchema.safeParse({
      ...applicationDefaults,
      terms: false,
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const messages = result.error.issues.map((issue) => issue.message);
      expect(messages).toContain("Name must be at least 2 characters.");
      expect(messages).toContain("Enter a valid email address.");
      expect(messages).toContain("Pick a role.");
      expect(messages).toContain("Pick a team.");
      expect(messages).toContain("Pick an experience level.");
      expect(messages).toContain("You must accept the terms to continue.");
    }
  });

  it("rejects a note longer than 280 characters", () => {
    const result = applicationSchema.safeParse({
      ...applicationDefaults,
      name: "Ada Lovelace",
      email: "ada@example.com",
      role: "frontend",
      team: "platform",
      experience: "senior",
      note: "a".repeat(281),
      terms: true,
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]?.message).toBe(
        "Keep it under 280 characters.",
      );
    }
  });
});
