import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <div className="flex w-full items-center justify-center">
      <Loader2 className="size-20 animate-spin text-yellow-2" />
    </div>
  );
}
