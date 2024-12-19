import { Loader2 } from "lucide-react";

const Loader = ({ type, onClick }: { type?: string; onClick?: () => void }) => {
  return (
    <div
      onClick={onClick}
      className={`flex size-full animate-pulse cursor-pointer items-center justify-center rounded-md border border-secondary text-3xl font-bold text-secondary hover:animate-none hover:border-primary hover:text-gold-main hover:ease-in-out ${type ? type : ""}`}
    >
      <Loader2
        size={24}
        className="animate-spin"
        stroke="currentColor"
        strokeWidth={2}
      />
    </div>
  );
};

export default Loader;
