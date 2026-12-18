import { z } from "zod";

export const roles = [
  { label: "Frontend engineer", value: "frontend" },
  { label: "Backend engineer", value: "backend" },
  { label: "Fullstack engineer", value: "fullstack" },
  { label: "Designer", value: "designer" },
  { label: "Product manager", value: "product" },
];

export const teams = [
  { label: "Platform", value: "platform" },
  { label: "Growth", value: "growth" },
  { label: "Payments", value: "payments" },
  { label: "Internal tools", value: "internal-tools" },
];

export const experiences = [
  { label: "Junior (0–2 years)", value: "junior" },
  { label: "Mid (2–5 years)", value: "mid" },
  { label: "Senior (5+ years)", value: "senior" },
];

export const applicationSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.email("Enter a valid email address."),
  role: z.string().min(1, "Pick a role."),
  team: z.string().min(1, "Pick a team."),
  experience: z.string().min(1, "Pick an experience level."),
  note: z.string().max(280, "Keep it under 280 characters.").optional(),
  newsletter: z.boolean(),
  terms: z.boolean().refine((value) => value, {
    message: "You must accept the terms to continue.",
  }),
});

export type ApplicationValues = z.infer<typeof applicationSchema>;

export const applicationDefaults: ApplicationValues = {
  name: "",
  email: "",
  role: "",
  team: "",
  experience: "",
  note: "",
  newsletter: false,
  terms: false,
};
