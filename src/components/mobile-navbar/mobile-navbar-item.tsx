import Image from "next/image";
import { twMerge } from "tailwind-merge";
interface MobileNavbarItemProps {
  item: TabsItem;
  isActive: boolean;
  onClick: () => void;
  avatar?: string;
}

interface TabsItem {
  name: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  type: "href" | "popup";
  href?: string;
  page?: React.ReactNode;
}

const MobileNavbarItem: React.FC<MobileNavbarItemProps> = ({
  item,
  isActive,
  onClick,
  avatar,
}) => {
  const Icon = item.icon;

  return (
    <div
      onClick={onClick}
      className="relative flex size-16 cursor-pointer flex-col items-center justify-center gap-1 p-2"
    >
      {isActive && <div className="bg-gold-main absolute top-0 h-0.5 w-full" />}
      <div className="flex size-6 items-center justify-center">
        {item.name === "Profile" && avatar ? (
          <div className="flex items-center justify-center rounded bg-light-2/10">
            <Image
              src={avatar}
              alt="avatar"
              width={24}
              height={24}
              className="rounded"
            />
          </div>
        ) : (
          <Icon
            className={twMerge(
              "transition-all duration-200 ease-in-out size-6",
              isActive ? "text-gold-main" : "text-light-2",
              item.name === "Rewards" && "text-green-1",
            )}
          />
        )}
      </div>
      <span
        className={twMerge(
          "text-xs font-semibold transition-all duration-200 ease-in-out",
          isActive ? "text-gold-main" : "text-light-2",
          item.name === "Rewards" && "text-green-1",
        )}
      >
        {item.name}
      </span>
    </div>
  );
};

export { MobileNavbarItem };
export type { MobileNavbarItemProps, TabsItem };
