import axios from "axios";

const api = axios.create({
  baseURL: "/api",
});

if (typeof window !== "undefined") {
  api.defaults.headers["Authorization"] = `Bearer ${localStorage.getItem(
    "a_token"
  )}`;
}

export default api;
