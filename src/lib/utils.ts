import type { AxiosRequestConfig } from "axios";

export function safeUrl(config?: AxiosRequestConfig): string {
  if (!config) return "UNKNOWN_URL";

  const base = config.baseURL ?? "";
  const path = config.url ?? "";

  return base.endsWith("/") || path.startsWith("/")
    ? base + path
    : `${base}/${path}`;
}
