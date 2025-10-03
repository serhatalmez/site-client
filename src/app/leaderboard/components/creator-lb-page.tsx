import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { CreatorLeaderboardEntries } from "@/app/landing/components/creator-leaderboard";
import { useAppStore } from "@/features/app/store";
import type {
  CreatorLeaderboard,
  IParticipant,
} from "@/features/leaderboard/types";
import Coin from "@/icons/coin.svg";
import Points from "@/icons/points.svg";
import Trophy from "@/icons/trophy.svg";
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
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  }>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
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
        (participant) => participant.id === me.id,
      );

      const ownIndex = participants.findIndex(
        (participant) => participant.id === me.id,
      );

      if (ownParticipant) {
        setOwnData(ownParticipant);
        setOwnPlacement(ownIndex + 1);
      }
    }
  }, [me, participants]);

  const getTimeRemaining = useCallback(() => {
    const now = new Date();
    const end = new Date(creatorData?.end || now);
    const total = end.getTime() - now.getTime();
    const seconds = Math.floor((total / 1000) % 60);
    const minutes = Math.floor((total / 1000 / 60) % 60);
    const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
    const days = Math.floor(total / (1000 * 60 * 60 * 24));
    return {
      days,
      hours,
      minutes,
      seconds,
    };
  }, [creatorData]);

  useEffect(() => {
    const updateTimeLeft = () => {
      setTimeLeft(getTimeRemaining());
    };

    updateTimeLeft();
    const timer = setInterval(updateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [getTimeRemaining]);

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
        <TimerBoxComponent timeLeft={timeLeft} />
      </div>
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2.5">
          <Trophy className="size-[18px] text-light-2" />
          <span className="font-semibold text-light-2">Placements</span>
        </div>
        <CreatorLeaderboardEntries
          participants={participants}
          prizeDistribution={prizeDistribution}
          boxClassName="!px-0"
        />
      </div>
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

const TimerBoxComponent = ({
  timeLeft,
}: {
  timeLeft: {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  };
}) => {
  return (
    <div className="flex items-center gap-2 max-md:order-2 max-md:w-full">
      <div className="flex w-20 flex-col gap-3 rounded-lg border border-white/10 bg-light-5 px-4 py-3 max-md:w-full">
        <div className="text-center text-xl font-bold text-light-1">
          {timeLeft.days}
        </div>
        <div className="text-center text-sm font-medium text-light-2">Days</div>
      </div>
      <div className="flex w-20 flex-col gap-3 rounded-lg border border-white/10 bg-light-5 px-4 py-3 max-md:w-full">
        <div className="text-center text-xl font-bold text-light-1">
          {timeLeft.hours}
        </div>
        <div className="text-center text-sm font-medium text-light-2">
          Hours
        </div>
      </div>
      <div className="flex w-20 flex-col gap-3 rounded-lg border border-white/10 bg-light-5 px-4 py-3 max-md:w-full">
        <div className="text-center text-xl font-bold text-light-1">
          {timeLeft.minutes}
        </div>
        <div className="text-center text-sm font-medium text-light-2">
          Minutes
        </div>
      </div>
      <div className="flex w-20 flex-col gap-3 rounded-lg border border-white/10 bg-light-5 px-4 py-3 max-md:w-full">
        <div className="text-center text-xl font-bold text-light-1">
          {timeLeft.seconds}
        </div>
        <div className="text-center text-sm font-medium text-light-2">
          Seconds
        </div>
      </div>
    </div>
  );
};

TimerBoxComponent.displayName = "TimerBoxComponent";
