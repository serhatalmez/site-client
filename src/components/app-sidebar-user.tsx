import { Gift } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/features/app/store";
import { XpToLevel } from "@/utils/xp-to-level";

import { LevelArea } from "./level-area";
import { Button } from "./ui/button";

const AppSidebarUser = () => {
  const router = useRouter();

  const { me } = useAppStore(
    useShallow((state) => {
      return {
        me: state.me,
      };
    }),
  );

  if (!me) return null;

  return (
    <div className="flex w-full flex-col gap-3 p-2 transition-all duration-300 group-data-[collapsible=icon]:px-0 transiti">
      <div
        className="flex w-full cursor-pointer items-center gap-2"
        onClick={() => router.push("/profile")}
      >
        <Image
          src={me?.avatar}
          alt="avatar"
          width={48}
          height={48}
          className="size-8 rounded transition-all duration-300 group-data-[collapsible=icon]:size-10"
        />
        <div className="flex w-full flex-col gap-2">
          <div className="flex items-center gap-2">
            <p className="max-w-[100px] truncate text-sm font-medium">
              {me.displayName}
            </p>
            <LevelArea
              level={XpToLevel(me.xp)}
              rank={me.currentLevel?.Tier}
              role={me.role}
              size="sm"
              useRank
            />
          </div>
          <div className="h-1 w-full rounded-full bg-gray-secondary">
            <div
              className="h-full rounded-full bg-yellow-2"
              style={{ width: `${me.levelProgress}%` }}
            />
          </div>
        </div>
      </div>

      <Button
        variant="green"
        className="w-full truncate"
        size={"sm"}
        onClick={() => router.push("/rewards")}
      >
        <Gift className="size-4 transition-all duration-300 group-data-[collapsible=icon]:ml-2" />

        <span className="w-[3.8rem] truncate transition-all duration-300 group-data-[collapsible=icon]:w-0">
          Rewards
        </span>
      </Button>
    </div>
  );
};

export default AppSidebarUser;
