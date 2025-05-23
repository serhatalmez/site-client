import { cn } from "@/lib/utils";

interface ProfileButtonItemProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  content: React.ReactNode;
  isActive: boolean;
  className?: string;
  contentClassName?: string;
}

const ProfileButtonItem: React.FC<ProfileButtonItemProps> = ({
  title,
  description,
  icon,
  content,
  isActive,
  className,
  contentClassName,
}) => {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-6 border-2 border-transparent rounded-lg bg-dark-1 p-6",
        isActive && "border-white/10 bg-[#342D1B]",
        className,
      )}
    >
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2">
          {icon}
          <span className="break-keep text-sm font-semibold text-light-2">
            {title}
          </span>
        </div>
        <span className="text-[10px] font-semibold text-light-4">
          {description}
        </span>
      </div>
      <div
        className={cn(
          "flex w-1/3 items-center justify-end gap-3",
          contentClassName,
        )}
      >
        {content}
      </div>
    </div>
  );
};
export default ProfileButtonItem;
