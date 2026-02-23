import { Trans } from "@lingui/react";
import Image from "next/image";

import DisplayUser from "@/components/display-user";
import { useDeviceSize } from "@/features/app/hooks/useMobile";
import type { LeaderboardEntryForTable } from "@/features/leaderboard/types";
import Coin from "@/icons/coin.svg";
import PointsIcon from "@/icons/points.svg";
import { cn } from "@/lib/utils";
import { formatNumberToReadable } from "@/utils/format-number-to-readable";

import PointDisplayer from "./point-displayer";
import { CoinDisplayer } from "@/components/coin-displayer";

const TopThree = ({ entries }: { entries: LeaderboardEntryForTable[] }) => {
  const { isMobile } = useDeviceSize();
  const displayOrder = [1, 0, 2];

  const returnContainerBackground = (orderIndex: number) => {
    switch (orderIndex) {
      case 0:
        return "linear-gradient(145deg,rgba(255, 201, 26, 1) 0%, rgba(204, 137, 21, 1) 18%, rgba(255, 209, 61, 1) 54%, rgba(179, 104, 18, 1) 86%, rgba(235, 199, 81, 1) 100%)";
      case 1:
        return "linear-gradient(145deg, rgba(192, 192, 192, 1) 0%, rgba(169, 169, 169, 1) 18%, rgba(211, 211, 211, 1) 54%, rgba(128, 128, 128, 1) 86%, rgba(220, 220, 220, 1) 100%)";
      case 2:
        return "linear-gradient(145deg, rgba(205, 127, 50, 1) 0%, rgba(160, 82, 45, 1) 18%, rgba(210, 105, 30, 1) 54%, rgba(139, 69, 19, 1) 86%, rgba(160, 82, 45, 1) 100%)";
      default:
        return "linear-gradient(145deg, rgba(205, 127, 50, 1) 0%, rgba(160, 82, 45, 1) 18%, rgba(210, 105, 30, 1) 54%, rgba(139, 69, 19, 1) 86%, rgba(160, 82, 45, 1) 100%)";
    }
  };

  const returnContainerStyle = (orderIndex: number) => {
    switch (orderIndex) {
      case 0:
        return "border-2 border-[#FFDA7D]/30";
      case 1:
        return "border-2 border-white/30";
      case 2:
        return "border-2 border-[#FF9F5F]/30";
      default:
        return "border-2 border-[#FF9F5F]/30";
    }
  };

  return (
    <div className={cn("flex w-full justify-end items-end gap-3 md:gap-12")}>
      {displayOrder.map((orderIndex, idx) => {
        const entry = entries[orderIndex];
        const position = orderIndex + 1;

        return (
          <div
            key={entry.user.id}
            className={
              "relative flex h-full w-[calc((100%/3)-0.5rem)] shrink-0 flex-col items-center justify-end md:w-[calc((100%/3)-2rem)]"
            }
            style={{
              zIndex: position - idx,
            }}
          >
            <div
              className={cn(
                "flex items-center justify-center h-40 w-full rounded-t-3xl text-[72px] font-bold text-white",
                returnContainerStyle(orderIndex),
              )}
              style={{
                background: returnContainerBackground(orderIndex),
                height: 156 - orderIndex * 10,
              }}
            >
              {position === 1 && (
                <Image
                  src={"/assets/crown.png"}
                  alt="crown"
                  width={48}
                  height={48}
                  className="absolute -left-2 -top-6"
                />
              )}
              {position}
            </div>
            <div className="flex w-full shrink-0 flex-col items-center gap-px">
              <div className="flex w-full items-center justify-between bg-light-5 px-4 py-3 max-md:justify-center">
                <p className="text-xs font-medium text-light-4 max-md:hidden">
                  User
                </p>
                <DisplayUser
                  user={entry.user || entry}
                  className="gap-3 max-md:hidden"
                  nameRankClassName="gap-3"
                />
                <p className="hidden truncate text-xs font-semibold text-light-4 max-md:block">
                  {entry.user.username}
                </p>
              </div>
              <div className="flex w-full items-center justify-between bg-dark-1 px-4 py-3 max-lg:flex-col">
                <p className="text-xs font-medium text-light-4">Prize</p>
                <CoinDisplayer amount={entry.prize} />
              </div>
              <div className="flex w-full items-center justify-between rounded-b-xl bg-dark-1 px-4 py-3  max-lg:flex-col">
                <p className="text-xs font-medium text-light-4">Points</p>
                <PointDisplayer
                  points={entry.totalPoints}
                  wagered={entry.totalWager}
                  trigger={
                    <CoinDisplayer
                      amount={entry.totalPoints}
                      customIcon={PointsIcon}
                    />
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
