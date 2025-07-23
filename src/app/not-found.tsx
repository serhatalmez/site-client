// app/not-found.tsx
"use client";

import { useEffect } from "react";

export default function NotFound() {
  useEffect(() => {
    const currentPath = window.location.pathname;
    const pathSegments = currentPath.split("/").filter(Boolean);
    const locale = pathSegments[0] || "en-US";

    window.location.replace(`/${locale}`);
  }, []);

  return null;
}
