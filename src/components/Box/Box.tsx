import { twMerge } from "tailwind-merge";

const Box = ({ children, className }: IBoxProps) => {
  return (
    <div
      className={twMerge(
        "rounded-md border border-gray-main bg-dark-secondary p-1",
        className,
      )}
    >
      {children}
    </div>
  );
};

interface IBoxProps {
  children: React.ReactNode;
  className?: string;
}

export { Box };
