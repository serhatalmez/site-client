import axios from "axios";
import toast from "react-hot-toast";

import { isBrowser } from "@/utils/is-browser";

axios.defaults.withCredentials = true;

const api = axios.create({
  baseURL: isBrowser()
    ? "/api"
    : (process.env.NEXT_PUBLIC_API_BASE_URL as string),
  withCredentials: true,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!isBrowser()) {
      return Promise.reject(error);
    }

    if (!error.response.data.success && error.response.data.notify !== false) {
      if (typeof error.response.data.error === "string") {
        toast.error(error.response.data.error);
      } else if (error.response.data.error.message_error) {
        // HARDCODE FIX CHANGE IT LATER
        if (error.response.data.error.message_error === "Unauthorized.") {
          return;
        }

        toast.error(error.response.data.error.message_error);
      }
    }

    throw error;
  },
);

export { api };
