import axios from "axios";
import toast from "react-hot-toast";

import { isBrowser } from "@/utils/is-browser";

axios.defaults.withCredentials = true;

const api = axios.create({
  baseURL: isBrowser()
    ? "/main-api"
    : (process.env.NEXT_PUBLIC_API_BASE_URL as string),
  withCredentials: true,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!isBrowser()) {
      return Promise.reject(error);
    }

    const errorData = error.response?.data?.error || {};
    const { message, notify } = errorData as {
      message?: string;
      notify?: boolean;
    };

    if (!error.response?.data?.success && notify) {
      if (message) {
        toast.error(message);
      }
    }

    throw error;
  },
);

export { api };
