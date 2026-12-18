import type { AxiosRequestConfig } from "axios";
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function safeUrl(config?: AxiosRequestConfig): string {
  if (!config) return "UNKNOWN_URL";

  const base = config.baseURL ?? "";
  const path = config.url ?? "";

  return base.endsWith("/") || path.startsWith("/")
    ? base + path
    : `${base}/${path}`;
}
