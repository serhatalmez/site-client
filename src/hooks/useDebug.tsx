"use client";

const useDebug = () => {
  return {
    enabled: localStorage.getItem("debug") === "true",
  };
};

export { useDebug };
