import Image from "next/image";
import { useEffect, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/features/app/store";
import type {
  CreatorLeaderboard,
  IParticipant,
  LeaderboardEntryForTable,
} from "@/features/leaderboard/types";
import Coin from "@/icons/coin.svg";
import Points from "@/icons/points.svg";

import { LBHeaderTimer } from "./lb-header-timer";
import { LeaderboardEntriesTable } from "./leaderboard-entries";
interface CreatorLeaderboardPageProps {
  creatorData: CreatorLeaderboard;
}

const CreatorLeaderboardPage = ({
  creatorData,
}: CreatorLeaderboardPageProps) => {
  const [participants, setParticipants] = useState<IParticipant[]>([]);
  const [prizeDistribution, setPrizeDistribution] = useState<number[]>([]);
  const [endDate, setEndDate] = useState<string>("");
  const [ownPlacement, setOwnPlacement] = useState<number | null>(null);
  const [ownData, setOwnData] = useState<IParticipant | null>(null);

  const { me } = useAppStore(
    useShallow((state) => ({
      me: state.me,
    })),
  );

  useEffect(() => {
    if (creatorData) {
      setParticipants(creatorData.users);
      setPrizeDistribution(creatorData.prizeDistribution);
      setEndDate(creatorData.end);
    }
  }, [creatorData]);

  useEffect(() => {
    if (me && participants.length > 0) {
      const ownParticipant = participants.find(
        (participant) => participant.user.id === me.id,
      );

      const ownIndex = participants.findIndex(
        (participant) => participant.user.id === me.id,
      );

      if (ownParticipant) {
        setOwnData(ownParticipant);
        setOwnPlacement(ownIndex + 1);
      }
    }
  }, [me, participants]);

  const cLbEntries = participants.map((entry, index) => ({
    ...entry,
    rank: index + 1,
    prize: prizeDistribution[index] || 0,
    totalWager: entry.totalAmount,
    totalPoints: entry.totalAmount,
    tickets: 0,
  })) as LeaderboardEntryForTable[];

  return (
    <div className="flex w-full flex-col gap-8">
      <div className="flex items-center justify-center gap-8 max-md:flex-col max-md:gap-4">
        <div className="flex items-center gap-2.5 max-md:order-3 max-md:w-full max-md:flex-col">
          {ownData && (
            <>
              <TextBoxComponent title="Your Position">
                <div className="w-fit rounded-full bg-light-5 px-2 py-0.5">
                  <span className="w-fit text-sm font-semibold text-light-3">
                    {ownPlacement}
                  </span>
                </div>
              </TextBoxComponent>
              <TextBoxComponent title="Your Points">
                <div className="flex items-center gap-2">
                  <Points className="size-[18px] text-light-2" />
                  <span className="w-fit text-sm font-semibold text-light-2">
                    {Math.floor(Number(ownData.totalAmount))} Points
                  </span>
                </div>
              </TextBoxComponent>
              {ownPlacement && (
                <TextBoxComponent title="Your Reward">
                  <div className="flex items-center gap-2">
                    <Coin className="size-[18px]" />
                    <span className="w-fit text-sm font-semibold text-light-1">
                      {prizeDistribution[ownPlacement - 1] || 0}
                    </span>
                  </div>
                </TextBoxComponent>
              )}
            </>
          )}
        </div>
        <div className="size-32 rounded-full bg-yellow-2 max-md:order-1">
          <Image
            src={creatorData.affiliate.avatar || ""}
            alt={creatorData.affiliate.username || "Creator Avatar"}
            width={128}
            height={128}
            className="rounded-full object-cover"
          />
        </div>
        <LBHeaderTimer endDate={endDate} />
      </div>
      <LeaderboardEntriesTable entries={cLbEntries} />
    </div>
  );
};

export default CreatorLeaderboardPage;

const TextBoxComponent = ({
  title,
  children,
}: {
  title: string;
  children?: React.ReactNode;
}) => {
  return (
    <div className="flex flex-col gap-3 rounded-lg bg-dark-1 p-4 max-md:w-full">
      <div className="text-sm font-medium text-light-3">{title}</div>
      {children && <div>{children}</div>}
    </div>
  );
};
TextBoxComponent.displayName = "TextBoxComponent";
