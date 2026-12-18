import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ApplicationValues } from "./schema";

interface SubmissionState {
  lastSubmission: ApplicationValues | null;
  setLastSubmission: (values: ApplicationValues) => void;
  clearLastSubmission: () => void;
}

export const useSubmissionStore = create<SubmissionState>()(
  persist(
    (set) => ({
      lastSubmission: null,
      setLastSubmission: (values) => set({ lastSubmission: values }),
      clearLastSubmission: () => set({ lastSubmission: null }),
    }),
    { name: "keel-last-submission" },
  ),
);
