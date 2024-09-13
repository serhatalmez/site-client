"use client";

import axios, { type AxiosRequestConfig } from "axios";
import { isBrowser } from "@/utils/isBrowser";

axios.defaults.withCredentials = true;

const api = axios.create({
  baseURL: isBrowser() ? "/api" : (process.env.API_URL as string),
  withCredentials: true,
});

export { api };
