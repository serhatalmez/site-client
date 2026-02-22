import { Loader2 } from "lucide-react";

const Loader = () => {
  return (
    <div className="flex size-full items-center justify-center">
      <Loader2 className="size-8 animate-spin text-primary" />
    </div>
  );
};

export { Loader };

