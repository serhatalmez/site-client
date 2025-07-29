import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";

import type { LeaderboardRaffleEntry } from "@/contexts/LeaderBoardContext/types";
import { getLastRaffleBoard } from "@/features/leaderboard/domain";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import User from "@/icons/user.svg";

import PastWinnerCard from "./past-winner-card";

const PastRaffle = () => {
  const [prize, setPrize] = useState(0);
  const [entries, setEntries] = useState<LeaderboardRaffleEntry[]>([]);
  const { data: pastRaffleResponse } = useQuery({
    queryKey: ["pastRaffle"],
    queryFn: getLastRaffleBoard,
  });
  const { openModal } = useModal(EModalType.PAST_RAFFLE_WINNERS);

  useEffect(() => {
    if (pastRaffleResponse && pastRaffleResponse.data) {
      setPrize(pastRaffleResponse.data.prize);
      setEntries(pastRaffleResponse.data.entries);
    }
  }, [pastRaffleResponse]);

  if (!pastRaffleResponse || !pastRaffleResponse.data) return null;

  const handleCardClick = () => {
    openModal({
      data: {
        pastRaffleResponse: pastRaffleResponse,
      },
    });
  };

  return (
    <div className="flex w-full flex-col gap-6">
      <div className="flex w-full flex-col gap-4">
        <div className="flex items-center gap-2.5">
          <User className="size-[18px] text-light-2" />
          <span className="font-semibold text-light-2">Previous Winners</span>
        </div>
        <span className="text-xs font-medium text-light-3">
          Check out the latest six winners and its respective placements
        </span>
      </div>
      <div className="grid grid-cols-6 gap-3 max-md:grid-cols-2">
        {entries.map((entry, index) => (
          <PastWinnerCard
            key={index}
            user={entry.user}
            onClick={handleCardClick}
            prize={prize}
            points={entry.tickets}
          />
        ))}
      </div>
    </div>
  );
};

export default PastRaffle;
