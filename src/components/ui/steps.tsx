import { twMerge } from "tailwind-merge";

interface StepsProps {
  totalSteps: number;
  currentStep: number;
  size?: number;
  parentClassName?: string;
}

const Steps = ({
  totalSteps,
  currentStep,
  size = 1.5,
  parentClassName,
}: StepsProps) => {
  return (
    <div
      className={twMerge(
        "flex items-center justify-center gap-3",
        parentClassName || "",
      )}
    >
      {Array.from({ length: totalSteps }).map((_, index) => (
        <div
          key={index}
          className={twMerge(
            `size-${size} rounded-full`,
            currentStep === index + 1 ? "bg-gold-main" : "bg-gray-secondary",
          )}
        />
      ))}
    </div>
  );
};

export { Steps };
