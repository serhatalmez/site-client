"use client";

import axios, { type AxiosRequestConfig } from "axios";
import toast from "react-hot-toast";
import { isBrowser } from "@/utils/isBrowser";
import { errorsMap } from "@/utils/errorsMapper";

axios.defaults.withCredentials = true;

const api = axios.create({
  baseURL: isBrowser() ? "/api" : (process.env.API_URL as string),
  withCredentials: true,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!error.response.data.success && error.response.data.notify !== false) {
      if (typeof error.response.data.error === "string") {
        toast.error(errorsMap(error.response.data.error));
      } else if (
        error.response.data.error.error_message &&
        !error.response.data.error.error_message.startsWith("plinko.error")
      ) {
        toast.error(errorsMap(error.response.data.error.error_message));
      }
    }

    throw error;
  }
);

export { api };
