import { twMerge } from "tailwind-merge";

const Box = ({ children, color = "dark", className }: IBoxProps) => {
  return (
    <div
      className={twMerge(
        "border-1 text-thin rounded-md p-1",
        color === "gray" && "border-gray-b bg-gray-secondary",
        color === "dark" && "border-gray-main bg-dark-secondary",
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
