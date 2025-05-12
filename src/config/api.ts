import axios from "axios";
import toast from "react-hot-toast";

import { englishErrors } from "@/errors/english";
import type { ErrorService } from "@/types/errors";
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

    const { service, error_code, notify } = error.response.data.error as {
      service: ErrorService;
      error_code: string;
      notify: boolean;
    };

    if (!error.response.data.success && !notify) {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      const { description } = englishErrors[service][error_code];
      if (description) {
        toast.error(description);
      }
    }

    throw error;
  },
);

export { api };
