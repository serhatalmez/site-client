"use client";

import axios, { type AxiosRequestConfig } from "axios";
import { isBrowser } from "@/utils/isBrowser";
import { IRefreshToken } from "@/features/user/types";

axios.defaults.withCredentials = true;

const api = axios.create({
  baseURL: isBrowser() ? "/api" : (process.env.API_URL as string),
});

const getAccessToken = () => {
  if (isBrowser()) {
    return localStorage.getItem("a_token");
  }
};

const getRefreshToken = () => {
  if (isBrowser()) {
    return localStorage.getItem("r_token");
  }
};

const setAccessToken = (token: string) => {
  if (isBrowser()) {
    setAccessToken(token);
  }
};

const setRefreshToken = (token: string) => {
  if (isBrowser()) {
    localStorage.setItem("r_token", token);
  }
};

const removeAccessToken = () => {
  if (isBrowser()) {
    localStorage.removeItem("a_token");
  }
};

const removeRefreshToken = () => {
  if (isBrowser()) {
    localStorage.removeItem("r_token");
  }
};

api.interceptors.request.use(async (config) => {
  const token = getAccessToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config as AxiosRequestConfig & {
      __retry: boolean;
    };

    console.log(error.response);

    if (
      error.response?.status === 401 &&
      error.response.data.message === "auth.error.access_token_expired" &&
      !originalRequest.__retry
    ) {
      originalRequest.__retry = true;

      const token = await refreshToken();

      if (originalRequest.headers?.Authorization && token) {
        originalRequest.headers.Authorization = `Bearer ${token}`;
      }

      return await api(originalRequest);
    }

    return await Promise.reject(error);
  }
);

export const refreshToken = async () => {
  const refreshToken = getRefreshToken();

  if (!refreshToken) {
    return;
  }

  delete api.defaults.headers.common.Authorization;

  removeAccessToken();

  const response = (
    await api.post<IRefreshToken>("auth/refresh", { refreshToken })
  ).data;

  console.log(response);

  if (!response.success) {
    removeRefreshToken();
    return;
  }

  setAccessToken(response.data.accessToken);
  return response.data.accessToken;
};

export { api };
