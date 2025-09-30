import { Trans } from "@lingui/react";
import { Trans as TransMacro } from "@lingui/react/macro";
import Image from "next/image";

import DisplayUser from "@/components/display-user";
import { useDeviceSize } from "@/features/app/hooks/useMobile";
import { useLeaderboardStore } from "@/features/leaderboard/store";
import type {
  LeaderboardEntry,
  LeaderboardEntryForTable,
} from "@/features/leaderboard/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import Coin from "@/icons/coin.svg";
import PointsIcon from "@/icons/points.svg";
import { cn } from "@/lib/utils";
import { formatNumberToReadable } from "@/utils/format-number-to-readable";

import PointDisplayer from "./point-displayer";

const TopThree = ({
  entries,
  prizeDistribution,
}: {
  entries: LeaderboardEntryForTable[];
  prizeDistribution?: number[];
}) => {
  const { isMobile } = useDeviceSize();
  const displayOrder = [1, 0, 2];


  const returnImageWidthAndHeight = (orderIndex: number) => {
    if (isMobile) {
      switch (orderIndex) {
        case 0:
          return { width: 149, height: 308 };
        case 1:
          return { width: 90, height: 252 };
        case 2:
          return { width: 90, height: 252 };
        default:
          return { width: 90, height: 252 };
      }
    }
    switch (orderIndex) {
      case 0:
        return { width: 260, height: 411 };
      case 1:
        return { width: 170, height: 300 };
      case 2:
        return { width: 170, height: 300 };
      default:
        return { width: 156, height: 300 };
    }
  };

  const returnContainerStyle = (orderIndex: number) => {
    if (isMobile) {
      switch (orderIndex) {
        case 0:
          return "bg-[#795724] lg:h-16 border-white/20";
        case 1:
          return "bg-[#505050] lg:h-14";
        case 2:
          return "bg-[#3B2620] lg:h-14";
        default:
          return "bg-[#3B2620] lg:h-14";
      }
    }
    switch (orderIndex) {
      case 0:
        return "bg-[#795724] lg:h-16 border border-white/20 rounded-lg p-4 py-4";
      case 1:
        return "bg-[#505050] lg:h-14 border border-white/5 rounded-lg p-4";
      case 2:
        return "bg-[#3B2620] lg:h-14 border border-white/5 rounded-lg p-4";
      default:
        return "bg-[#3B2620] lg:h-14 border border-white/5 rounded-lg p-4";
    }
  };

  return (
    <div className={cn(
      "absolute flex w-full justify-center",
      isMobile ? "gap-0" : "gap-12"
    )}>
      {displayOrder.map((orderIndex, idx) => {
        const entry = entries[orderIndex];
        const position = orderIndex + 1;

        return (
          <div
            key={entry.user.id}
            className={cn(
              "relative flex flex-col items-center justify-center",
              !isMobile && "lg:px-12",
              !isMobile && orderIndex === 0 && "-mt-8",
              !isMobile && orderIndex === 1 && "lg:mt-12",
              !isMobile && orderIndex === 2 && "lg:mt-24",
              isMobile && orderIndex === 0 && "-mt-6 px-6",
              isMobile && orderIndex === 1 && "left-4 top-44 px-6 absolute",
              isMobile && orderIndex === 2 && "right-4 top-52 px-6 absolute"
            )}
            style={{
              zIndex: position - idx,
            }}
          >
            <Image
              src={`https://cdn.csgold.bet/assets/v2/lb/card_${position}.png`}
              alt={`Leaderboard Card ${position}`}
              width={returnImageWidthAndHeight(orderIndex).width}
              height={returnImageWidthAndHeight(orderIndex).height}
              className="object-cover"
            />
            <div
              className={cn(
                isMobile
                  ? position === 1
                    ? "absolute left-0 top-28 flex w-full flex-col items-center gap-2"
                    : "absolute left-0 top-[70px] flex w-full flex-col items-center gap-3"
                  : "absolute flex w-full flex-col items-center gap-3"
              )}
            >
              <div
                className={cn(
                  "flex items-center",
                  isMobile
                    ? "border border-white/5 rounded-lg p-2"
                    : returnContainerStyle(orderIndex),
                  isMobile && returnContainerStyle(orderIndex)
                )}
              >
                <DisplayUser
                  user={entry.user || entry}
                  className="gap-3"
                  usernameClassName={isMobile ? "!max-w-[40px] text-sm" : "!max-w-[70px]"}
                  nameRankClassName="gap-3"
                />
              </div>
              <div className={cn(
                "flex items-center",
                isMobile ? "h-11 gap-1 max-md:h-6" : "h-11 gap-3 max-md:h-6"
              )}>
                <div className="flex h-full w-fit items-center gap-2 rounded-lg border border-white/5 bg-[#372B04] p-3 max-md:px-2">
                  <Coin />
                  <div className="font-bold text-yellow-2 max-md:text-xs">
                    {isMobile && prizeDistribution
                      ? prizeDistribution[orderIndex] ?? 0
                      : entry.prize}
                  </div>
                </div>


                  <PointDisplayer
                    points={entry.totalPoints}
                    wagered={entry.totalWager}
                    trigger={
                      <div className="flex h-full w-fit items-center gap-2 rounded-lg border border-white/5 bg-green-4 p-3 max-md:px-2 max-md:py-1">
                        <PointsIcon className="text-green-1" />
                        <div className="flex items-center gap-1 max-md:text-xs">
                          <div className="font-semibold text-green-1 max-md:text-xs">
                            {formatNumberToReadable(entry.totalPoints)}
                          </div>
                          <span className="font-semibold text-green-1">
                            <Trans id="top.three_points" />
                          </span>
                        </div>
                      </div>
                    }
                  />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export { TopThree };
