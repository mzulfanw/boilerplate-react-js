import { httpClient } from "@/lib/axios";
import type { ApplicationValues } from "./schema";

export interface ApplicationResponse extends ApplicationValues {
  id: string;
}

export function submitApplication(
  values: ApplicationValues,
): Promise<ApplicationResponse> {
  return httpClient.post<ApplicationResponse>("/applications", values);
}
