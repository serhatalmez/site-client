"use client";

import * as Sentry from "@sentry/nextjs";
import { Copy } from "lucide-react";
import { useEffect } from "react";
import toast from "react-hot-toast";

import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <div className="main-padding app-h flex w-full flex-col items-center justify-center">
      <h2 className="text-xl font-semibold text-white">
        Something went wrong!
      </h2>
      <Button onClick={reset} className="mt-4 w-48">
        Try again
      </Button>
      <div
        onClick={() => {
          toast.success("Error copied to clipboard");
          navigator.clipboard.writeText(error.stack ?? "");
        }}
        className="mt-4 flex cursor-pointer items-center gap-1 text-sm text-white/40 transition-colors hover:text-white/60"
      >
        Copy the error
        <Copy className="ml-1 size-4" />
      </div>
    </div>
  );
}
