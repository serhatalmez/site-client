"use client";

import React, { useEffect, useState } from "react";

import { Modal } from "@/components/modal";
import type { LeaderboardRaffleEntry } from "@/contexts/LeaderBoardContext/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import Coin from "@/icons/coin.svg";
import Points from "@/icons/points.svg";
import User from "@/icons/user.svg";
import { cn } from "@/lib/utils";
import { commafy } from "@/utils/commafy";

import DisplayUser from "../display-user";
const PastRaffleWinnersModal = () => {
  const { isOpen, closeModal, data } = useModal(EModalType.PAST_RAFFLE_WINNERS);
  const [prize, setPrize] = useState(0);
  const [entries, setEntries] = useState<LeaderboardRaffleEntry[]>([]);

  useEffect(() => {
    if (data && data.data.pastRaffleResponse) {
      setPrize(data.data.pastRaffleResponse.data.prize);
      setEntries(data.data.pastRaffleResponse.data.entries);
    }
  }, [data]);

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeModal}
      title={"Previous Winners"}
      titleIcon={<User className="size-[18px] !text-light-3" />}
      className="border-light-5 bg-dark-1 md:w-[600px]"
    >
      <div className="flex w-full flex-col gap-4">
        <span className="text-xs font-medium text-light-3">
          Check out the latest six winners and its respective placements
        </span>
        <div className="flex w-full flex-col gap-1">
          {entries.map((entry, index) => (
            <div
              key={index}
              className="flex w-full gap-2 rounded-lg border border-light-1/5 bg-dark-2 p-3 max-md:flex-col max-md:gap-3"
            >
              <div className="flex w-full flex-row-reverse items-center justify-end gap-4 max-md:flex-row max-md:justify-between">
                <DisplayUser avatarSize={24} user={entry.user} />
                <div
                  className={cn(
                    "rounded-full bg-dark-1 p-0.5 px-2 text-[10px] font-semibold text-light-3",
                    index === 0 && "bg-yellow-4 text-yellow-2",
                    index === 1 && "bg-light-5 text-light-2",
                    index === 2 && "bg-[#5B3A1E] text-[#FF8433]",
                  )}
                >
                  {index + 1}
                </div>
              </div>
              <div className="flex w-full items-center justify-end gap-4 max-md:justify-between">
                <div className="flex items-center gap-2">
                  <Points className="size-[18px] text-light-2" />
                  <span className="text-xs font-medium text-light-3">
                    {entry.tickets} Points
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Coin className="size-[18px] text-light-2" />
                  <span className="text-xs font-medium text-light-3">
                    {commafy(prize)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Modal>
  );
};

export { PastRaffleWinnersModal };
