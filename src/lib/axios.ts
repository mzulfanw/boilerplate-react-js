import type { AxiosInstance, AxiosRequestConfig } from "axios";
import axios, { type AxiosError } from "axios";
import { useAuthStore } from "@/features/auth/store";
import env from "../config/env";
import { logger } from "./logger";
import { safeUrl } from "./utils";

interface BackendErrorResponse {
  message?: string;
  [key: string]: unknown;
}

export interface HttpError {
  message: string;
  status?: number;
  data?: BackendErrorResponse;
}

class HttpClientFacade {
  private readonly client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: env.VITE_BACKEND_ENDPOINT,
      timeout: env.VITE_API_TIMEOUT,
      headers: {
        "Content-Type": "application/json",
      },
    });

    this.attachInterceptors();
  }

  private attachInterceptors() {
    this.client.interceptors.request.use(
      (config) => {
        const token = useAuthStore.getState().token;
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        logger.info("API REQUEST", "Axios", {
          method: config.method,
          url: safeUrl(config),
          params: config.params,
          body: config.data,
        });
        return config;
      },
      (error: AxiosError) => {
        logger.error("API REQUEST FAILED BEFORE SENDING", "Axios", error);
        return Promise.reject(
          this.normalizeError(error as AxiosError<BackendErrorResponse>),
        );
      },
    );

    this.client.interceptors.response.use(
      (response) => {
        logger.info("API RESPONSE", "Axios", {
          url: safeUrl(response.config),
          status: response.status,
          data: response.data,
        });
        return response;
      },
      (error: AxiosError) => {
        if (error.response?.status === 401) {
          useAuthStore.getState().logout();
          if (window.location.pathname !== "/login") {
            window.location.assign("/login");
          }
        }
        const _error = this.normalizeError(
          error as AxiosError<BackendErrorResponse>,
        );
        logger.error("API RESPONSE ERROR", "Axios", {
          url: safeUrl(error.config),
          status: _error.status,
          message: _error.message,
          data: _error.data,
        });
        return Promise.reject(
          this.normalizeError(error as AxiosError<BackendErrorResponse>),
        );
      },
    );
  }

  private normalizeError(error: AxiosError<BackendErrorResponse>): HttpError {
    const data = error.response?.data;
    return {
      message: data?.message ?? error.message,
      status: error.response?.status,
      data,
    };
  }

  async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const res = await this.client.get<T>(url, config);
    return res.data;
  }

  async post<T>(
    url: string,
    body?: unknown,
    config?: AxiosRequestConfig,
  ): Promise<T> {
    const res = await this.client.post<T>(url, body, config);
    return res.data;
  }

  async put<T>(
    url: string,
    body?: unknown,
    config?: AxiosRequestConfig,
  ): Promise<T> {
    const res = await this.client.put<T>(url, body, config);
    return res.data;
  }

  async delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const res = await this.client.delete<T>(url, config);
    return res.data;
  }
}

export const httpClient = new HttpClientFacade();
