import { ChevronRight } from "lucide-react";
import Image from "next/image";
import { useShallow } from "zustand/react/shallow";

import { LevelArea } from "@/components/level-area";
import { useAppStore } from "@/features/app/store";
import Coin from "@/icons/coin.svg";
import Points from "@/icons/points.svg";
import type { LevelInfo } from "@/types/level";
import { commafy } from "@/utils/commafy";
interface PastWinnerCardProps {
  user: {
    username: string;
    avatar: string;
    xp: number;
    currentLevel: LevelInfo;
    isAnon: boolean;
  };
  prize: number;
  points: number;
  onClick: () => void; // Optional click handler
}

const PastWinnerCard = ({
  user,
  prize,
  points,
  onClick,
}: PastWinnerCardProps) => {
  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));

  if (!me) return null;
  return (
    <div
      className="group flex cursor-pointer flex-col rounded-xl"
      onClick={onClick}
    >
      <div className="flex flex-col gap-3 rounded-t-xl border border-light-1/5 bg-[radial-gradient(76%_55.84%_at_50%_0%,_#424A63_0%,_#202430_100%)] p-6 group-hover:bg-[radial-gradient(76%_55.84%_at_50%_0%,_#5F6883_0%,_#252A39_100%)]">
        <div className="flex flex-col gap-2">
          {/* <span className="text-center text-[10px] font-light text-light-3">
            {timeText}
          </span> */}
          <span className="text-center text-xs font-semibold text-light-3">
            WINNER
          </span>
        </div>
        <div className="flex flex-col items-center gap-4">
          <div className="flex size-16 min-h-16 min-w-16 items-center justify-center">
            <div className="relative flex size-16 items-center justify-center">
              <div className="absolute left-0 top-0 size-16 rounded-full border border-yellow-2 opacity-10"></div>
              <div className="relative z-50 flex size-14 items-center justify-center rounded-xl border-2 border-yellow-2">
                <div className="absolute left-3.5 top-2.5 size-8 rounded-full bg-yellow-2 blur-md"></div>
                <Image
                  width={48}
                  height={48}
                  src={user.avatar || ""}
                  alt="User Avatar"
                  className="z-50 rounded-lg"
                />
              </div>
            </div>
          </div>
          <div className="flex w-full items-center gap-2">
            <span className="truncate font-semibold leading-relaxed text-light-1">
              {user.username}
            </span>
            <LevelArea
              level={user.currentLevel.Level}
              rank={user.currentLevel.Tier}
              useRank
            />
          </div>
        </div>
        <div className="flex flex-col items-center gap-6">
          <div
            className="relative flex items-center gap-2 rounded-lg px-4 py-2"
            style={{
              background:
                "linear-gradient(355deg, #15171E 8.91%, #15171E 50.61%, #343D5A 50.61%, #15171E 91.51%),linear-gradient(0deg, rgba(255, 201, 26, 0.2), rgba(255, 201, 26, 0.2))",
              boxShadow: "0px 4px 0px 0px #1D190C",
            }}
          >
            <div className="absolute left-0 top-0 size-full rounded-lg bg-yellow-2/20"></div>
            <Coin className="size-4" />
            <span className="text-sm font-bold text-light-1">
              {commafy(prize)}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Points className="size-[18px] text-light-3" />
            <span className="text-xs font-medium text-light-3">
              {points} Points
            </span>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between rounded-b-xl bg-dark-2 p-3 group-hover:bg-dark-1">
        <span className="text-xs font-medium text-light-3">Full List</span>
        <ChevronRight className="size-4 text-light-3" />
      </div>
    </div>
  );
};

export default PastWinnerCard;
