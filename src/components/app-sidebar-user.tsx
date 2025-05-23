import { TooltipArrow } from "@radix-ui/react-tooltip";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/features/app/store";
import GiftIcon from "@/icons/gift_filled.svg";
import { XpToLevel } from "@/utils/xp-to-level";

import { LevelArea } from "./level-area";
import { RewardsDropDown } from "./rewards-dropdown";
import { Button } from "./ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";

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

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setRewardsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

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

      <div ref={dropdownRef} className="relative overflow-visible">
        <TooltipProvider delayDuration={0}>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="secondary"
                onClick={() => setRewardsDropdownOpen(!rewardsDropdownOpen)}
                className="h-[50px] w-full justify-between truncate p-5"
              >
                <div className="flex items-center gap-1">
                  <GiftIcon className="text-green-2" />

                  <span className="w-[3.8rem] truncate font-semibold  text-green-2 transition-all duration-300 group-data-[collapsible=icon]:w-0">
                    Rewards
                  </span>
                </div>

                <ChevronDown />
              </Button>
            </TooltipTrigger>
            <TooltipContent
              side="right"
              align="center"
              className="hidden group-data-[collapsible=icon]:flex"
              sideOffset={6}
            >
              Rewards
              <TooltipArrow className="fill-light-5" />
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>

        <RewardsDropDown dropDownOpen={rewardsDropdownOpen} />
      </div>
    </div>
  );
};

export default AppSidebarUser;
