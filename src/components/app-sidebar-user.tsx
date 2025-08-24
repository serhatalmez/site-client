import Image from "next/image";
import { useRouter } from "next/navigation";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/features/app/store";
import { XpToLevel } from "@/utils/xp-to-level";

import { LevelArea } from "./level-area";

const AppSidebarUser = () => {
  const router = useRouter();
  const { me } = useAppStore(
    useShallow((state) => {
      return {
        me: state.me,
      };
    }),
  );

  return (
    me && (
      <div className="flex w-full flex-col gap-6 px-4 pb-6 pt-2 transition-all duration-200 group-data-[collapsible=icon]:px-0">
        <div
          className="flex w-full cursor-pointer items-center gap-3"
          onClick={() => router.push("/profile")}
        >
          <Image
            src={me?.avatar}
            alt="avatar"
            width={48}
            height={48}
            className="size-10 rounded transition-all duration-300 group-data-[collapsible=icon]:size-10"
          />
          <div className="flex size-full flex-col justify-between">
            <div className="flex items-center gap-2">
              <p className="max-w-[100px] truncate text-sm font-medium leading-5">
                {me?.username}
              </p>
              <LevelArea
                level={XpToLevel(me.xp)}
                rank={me.currentLevel?.Tier}
                role={me.role}
                size="sm"
                showLevel
              />
            </div>
            <div className="mb-0.5 mt-2 h-2 w-full rounded-full bg-dark-1">
              <div
                className="h-full rounded-full bg-yellow-2"
                style={{ width: `${me.levelProgress}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    )
  );
};

export default AppSidebarUser;
