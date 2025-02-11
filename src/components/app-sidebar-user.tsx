import { Gift } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { useShallow } from "zustand/react/shallow";

import { Icons } from "@/constants/icons";
import { LevelTiers } from "@/constants/level";
import { useRewardContext } from "@/contexts/RewardsContext/RewardsContext";
import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import { formatTimeEpoch } from "@/utils/format-time-epoch";
import { XpToLevel } from "@/utils/xp-to-level";

import { LevelArea } from "./level-area";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

type TimerData = {
  tier: string;
  timer: number;
  keys?: number;
};

const AppSidebarUser = () => {
  const router = useRouter();
  const { me } = useAppStore(
    useShallow((state) => ({
      me: state.me,
    })),
  );

  const {
    fetchRankcaseForUser,
    fetchRakeCaseForUser,
    fetchRankCaseId,
    fetchKeysForUser,
  } = useRewardContext();

  const inspectRewardCaseModal = useModal(EModalType.INSPECT_REWARD_CASE);
  const [timerData, setTimerData] = useState<Map<string, TimerData>>(new Map());
  const [isLoading, setIsLoading] = useState<boolean>(false);
  if (!me) return null;

  const currentTier = me.currentLevel?.Tier;
  const currentTierPosition = LevelTiers.indexOf(currentTier);
  const availableTiers = LevelTiers.slice(0, currentTierPosition + 1);

  const handleFetchTimerData = async () => {
    setIsLoading(true);
    try {
      const timersPromises = availableTiers.map(async (tier) => {
        const caseId = await fetchRankCaseId(tier);
        const caseUser = await fetchRankcaseForUser(caseId.data);
        const keys = await fetchKeysForUser(caseId.data);

        const timerValue =
          typeof caseUser.data.timer === "string"
            ? new Date(caseUser.data.timer).getTime()
            : caseUser.data.timer;

        return {
          tier,
          timer: timerValue,
          keys: keys.data,
        };
      });

      const timerResults = await Promise.all(timersPromises);
      const rakeResponse = await fetchRakeCaseForUser();
      const rakeTimer =
        typeof rakeResponse.data.timer === "string"
          ? new Date(rakeResponse.data.timer).getTime()
          : rakeResponse.data.timer;

      const newTimerData = new Map<string, TimerData>();
      timerResults.forEach((data) => {
        newTimerData.set(data.tier, data);
      });
      newTimerData.set("rake", { tier: "rake", timer: rakeTimer });

      setTimerData(newTimerData);
    } catch (error) {
      toast.error(`Failed to fetch rewards data ${error}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenRankCase = async (tier: string) => {
    const response = await fetchRankCaseId(tier);
    const rankCaseResponse = await fetchRankcaseForUser(response.data);
    const keys = await fetchKeysForUser(response.data);

    inspectRewardCaseModal.openModal({
      response: rankCaseResponse,
      rank: tier,
      keys,
      inspecting: false,
    });
  };

  const handleOpenRakeCase = async () => {
    const response = await fetchRakeCaseForUser();
    inspectRewardCaseModal.openModal({
      response,
      rank: null,
      inspecting: false,
    });
  };

  return (
    <div className="flex w-full flex-col gap-3 p-2 transition-all duration-300 group-data-[collapsible=icon]:px-0">
      <div
        className="flex w-full cursor-pointer items-center gap-2"
        onClick={() => router.push("/profile")}
      >
        <Image
          src={me.avatar}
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
              className="h-full rounded-full bg-gold-main"
              style={{ width: `${me.levelProgress}%` }}
            />
          </div>
        </div>
      </div>

      <DropdownMenu
        onOpenChange={(open) => {
          if (open) {
            handleFetchTimerData();
          }
        }}
      >
        <DropdownMenuTrigger asChild>
          <Button variant="deposit" className="w-full truncate" size="sm">
            <Gift className="size-4 transition-all duration-300 group-data-[collapsible=icon]:ml-2" />
            <span className="w-[3.8rem] truncate transition-all duration-300 group-data-[collapsible=icon]:w-0">
              Rewards
            </span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-full min-w-72 rounded border border-dark-main bg-dark-secondary p-2 shadow-dark-secondary-box">
          {isLoading ? (
            <div className="space-y-2">
              {availableTiers.map((_, index) => (
                <div
                  key={index}
                  className="flex animate-pulse items-center justify-between gap-2"
                >
                  <div className="size-4 rounded-full bg-gray-700" />
                  <div className="flex-1">
                    <div className="h-3 w-1/2 rounded bg-gray-700" />
                  </div>
                  <div className="h-6 w-16 rounded bg-gray-700" />
                </div>
              ))}
              <div className="flex animate-pulse items-center justify-between gap-2">
                <div className="size-4 rounded bg-gray-700" />
                <div className="flex-1">
                  <div className="h-3 w-1/3 rounded bg-gray-700" />
                </div>
                <div className="h-6 w-16 rounded bg-gray-700" />
              </div>
            </div>
          ) : (
            <>
              {availableTiers.map((tier) => {
                const data = timerData.get(tier);
                if (!data?.keys) return null;
                const now = Date.now();

                return (
                  <DropdownMenuItem
                    key={tier}
                    className="group relative w-full focus:bg-transparent focus:text-white"
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <Image
                        src={`https://cdn.csgold.bet/assets/v2/ICONS/${tier.toLocaleLowerCase()}.webp`}
                        alt={`${tier} Case`}
                        priority
                        width={16}
                        height={16}
                      />
                      <span className="flex-1 text-left">{tier}</span>
                      <Button
                        variant="default"
                        size="sm"
                        onClick={() => handleOpenRankCase(tier)}
                        className="text-xs"
                        disabled={data?.timer ? now < data.timer : false}
                      >
                        {data?.timer && now < data.timer
                          ? formatTimeEpoch(data.timer)
                          : "Redeem"}
                      </Button>
                    </div>
                  </DropdownMenuItem>
                );
              })}
              <DropdownMenuSeparator />
              <DropdownMenuItem className="group relative w-full focus:bg-transparent focus:text-white">
                <div className="flex w-full items-center justify-between gap-2">
                  <Icons.Coin />
                  <span className="flex-1 text-left">Rake Back</span>
                  <Button
                    variant="default"
                    size="sm"
                    onClick={handleOpenRakeCase}
                    className="text-xs"
                    disabled={
                      timerData.get("rake")?.timer
                        ? Date.now() < (timerData.get("rake")?.timer ?? 0)
                        : false
                    }
                  >
                    {timerData.get("rake")?.timer &&
                    Date.now() < (timerData.get("rake")?.timer ?? 0)
                      ? formatTimeEpoch(timerData.get("rake")?.timer ?? 0)
                      : "Redeem"}
                  </Button>
                </div>
              </DropdownMenuItem>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default AppSidebarUser;
