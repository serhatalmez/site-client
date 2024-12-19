import { twMerge } from "tailwind-merge";

const Box = ({ children, color = "dark", className }: IBoxProps) => {
  return (
    <div
      className={twMerge(
        "border text-thin rounded-md p-1 border-gray-b",
        color === "dark" && "border-gray-secondary bg-dark-secondary",
        className,
      )}
    >
      {children}
    </div>
  );
};

interface IBoxProps {
  color?: "dark" | "gray";
  children: React.ReactNode;
  className?: string;
}

export { Box };
