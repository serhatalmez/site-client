import React from "react";

import { cn } from "@/lib/utils";

function OverlayContainer({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute size-full flex items-center justify-center",
        className,
      )}
    >
      <div className="pointer-events-none flex size-full flex-col items-center justify-center gap-3 text-light-2">
        {children}
      </div>
    </div>
  );
}

export default OverlayContainer;
