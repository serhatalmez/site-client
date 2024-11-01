import { twMerge } from "tailwind-merge";

const Box = ({ children, className }: IBoxProps) => {
  return (
    <div
      className={twMerge(
        "p-1 bg-dark-secondary border border-gray-main rounded-site",
        className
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
