import { ChevronDown, GiftIcon } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/features/app/store";
import { XpToLevel } from "@/utils/xp-to-level";

import { LevelArea } from "./level-area";
import { RewardsDropDown } from "./rewards-dropdown";
import { Button } from "./ui/button";

const AppSidebarUser = () => {
  const router = useRouter();
  const [rewardsDropdownOpen, setRewardsDropdownOpen] = useState(false);
  const { me } = useAppStore(
    useShallow((state) => {
      return {
        me: state.me,
      };
    }),
  );

  return (
    <div className="flex w-full flex-col gap-6 px-4 pb-6 pt-2 transition-all duration-200 group-data-[collapsible=icon]:px-0">
      {me && (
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
                useRank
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
      )}

      <div className="relative overflow-visible">
        <Button
          onClick={() => setRewardsDropdownOpen(!rewardsDropdownOpen)}
          variant="ghost"
          className="flex w-56 items-center gap-2 rounded-md bg-dark-2 px-5 py-4 text-white"
        >
          <GiftIcon className="text-green-2" />
          <span className="font-semibold text-green-2 group-data-[collapsible=icon]:hidden">
            Rewards
          </span>
          <span className="flex-1" />
          <ChevronDown className="" />
        </Button>

        <RewardsDropDown dropDownOpen={rewardsDropdownOpen} />
      </div>
    </div>
  );
};

export default AppSidebarUser;
