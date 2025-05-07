import { TooltipArrow } from "@radix-ui/react-tooltip";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useShallow } from "zustand/react/shallow";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useAppStore } from "@/features/app/store";
import Rewards from "@/icons/rewards.svg";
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

  let state = sessionStorage.getItem("navbarOpen");
  if (state === "false") {
    state = "collapsed";
  } else {
    state = "expanded";
  }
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
      <TooltipProvider delayDuration={0}>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="secondary"
              className="h-[42px] w-full gap-1 truncate text-green-2"
              onClick={() => router.push("/rewards")}
            >
              <Rewards className="mr-0" />

              <span className="w-[3.8rem] truncate transition-all duration-300 group-data-[collapsible=icon]:w-0">
                Rewards
              </span>
            </Button>
          </TooltipTrigger>
          <TooltipContent
            side="right"
            align="center"
            hidden={state !== "collapsed"}
            sideOffset={6}
          >
            Rewards
            <TooltipArrow className="fill-dark-1" />
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
  );
};

export default AppSidebarUser;
