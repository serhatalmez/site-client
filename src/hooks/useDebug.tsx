"use client";

import toast from "react-hot-toast";

const useDebug = () => {
  return {
    enabled: localStorage.getItem("debug") === "true",
    toggle: () => {
      const mode = localStorage.getItem("debug");

      if (mode === "true") {
        toast.success("Debug mode disabled");
        localStorage.setItem("debug", "false");
      } else {
        toast.success("Debug mode enabled");
        localStorage.setItem("debug", "true");
      }
    },
  };
};

export { useDebug };
