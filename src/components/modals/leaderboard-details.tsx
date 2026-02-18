import { useAppStore } from "@/features/app/store";
import { LeaderboardEntry } from "@/features/leaderboard/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import Points from "@/icons/points.svg";
import Trophy from "@/icons/trophy.svg";
import { Trans } from "@lingui/react/macro";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useShallow } from "zustand/react/shallow";
import { AccordionItem } from "../accordion";
import AnimatedNumber from "../animated-number";
import { CoinDisplayer } from "../coin-displayer";
import { Modal } from "../modal";

const Details_FAQ = [
  {
    question: "How are the rewards distributed?",
    answer:
      "Rewards are distributed based on the points accumulated by participants. The more points you earn, the higher your position on the leaderboard and the better your rewards!",
  },
  {
    question: "How can I earn points?",
    answer:
      "You can earn points by participating in various activities and challenges. The more you engage, the more points you accumulate!",
  },
];

const LeaderboardDetailsModal = () => {
  const { closeModal, isOpen, data } = useModal(EModalType.LEADERBOARD_DETAILS);
  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));
  const [leaderboardData, setLeaderboardData] = useState(data?.leaderboard);

  const [myData, setMyData] = useState({
    position: 1,
    winnings: 123123,
    points: 123123,
  });

  useEffect(() => {
    if (data?.leaderboard) {
      setLeaderboardData(data.leaderboard);

      console.log("Received leaderboard data:", data.leaderboard);
      const myEntry = data.leaderboard.entries.find(
        (entry: LeaderboardEntry) => entry.user.id === me?.id,
      ) as LeaderboardEntry | undefined;
      if (myEntry) {
        setMyData({
          position: myEntry.rank || 0,
          winnings: 0,
          points: myEntry.totalPoints || 0,
        });
      } else {
        setMyData({
          position: 0,
          winnings: 0,
          points: 0,
        });
      }
    }
  }, [data?.leaderboard, me?.id]);

  return (
    <Modal
      title={leaderboardData?.name || "Leaderboard Details"}
      isOpen={isOpen}
      onClose={closeModal}
      className="w-full md:max-w-[511px]"
    >
      <div className="flex gap-4">
        <div className="flex flex-col gap-4">
          <p className="text-light-2 text-[10px] font-bold">
            <Trans id="leaderboard.modal.prizepool">PRIZE POOL</Trans>
          </p>
          <CoinDisplayer amount={leaderboardData?.prizePool || 0} size="xl" />
          <p className="text-xs font-medium text-light-3">
            <Trans id="leaderboard.modal.description">
              A small description of how verifying the results and stuff like
              that works. A small description of how verifying the results and
              stuff like that works
            </Trans>
          </p>
        </div>
        <div className="flex size-full items-center justify-center">
          <Image
            src="/assets/leaderboards/race_modal_artwork.webp"
            alt="Leaderboard Artwork"
            width={100}
            height={100}
          />
        </div>
      </div>
      <div className="flex items-center gap-2">
        <div className="px-4 py-3 gap-3 flex flex-col items-center bg-dark-2 rounded-lg w-full h-full">
          <p className="text-xs font-medium text-light-3">
            <Trans id="leaderboard.modal.yourposition">Your Position</Trans>
          </p>
          <div className="flex items-center gap-2 text-base">
            <Trophy className="size-4 text-green-5" />
            <p className="text-light-1 font-semibold">
              {myData.position !== -1 && myData.position !== 0
                ? myData.position
                : "No position"}
            </p>
          </div>
        </div>
        <div className="px-4 py-3 gap-3 flex flex-col items-center bg-dark-2 rounded-lg w-full h-full">
          <p className="text-xs font-medium text-light-3">
            <Trans id="leaderboard.modal.yourrewards">Your Rewards</Trans>
          </p>
          <div className="flex items-center gap-2 text-base">
            <CoinDisplayer amount={myData.winnings} size="lg" />
          </div>
        </div>
        <div className="px-4 py-3 gap-3 flex flex-col items-center bg-dark-2 rounded-lg w-full h-full">
          <p className="text-xs font-medium text-light-3">
            <Trans id="leaderboard.modal.yourpoints">Your Points</Trans>
          </p>
          <div className="flex items-center gap-2 text-base">
            <Points className="size-4 text-green-5" />
            <AnimatedNumber
              value={myData.points}
              className="text-light-1 text-base font-semibold"
            />
          </div>
        </div>
      </div>
      <div className="flex size-full flex-col gap-1">
        {Details_FAQ.map((question, index) => (
          <AccordionItem
            titleClassName="bg-dark-2 p-3 pl-4 text-light-4 text-xs"
            contentClassName="font-medium text-xs text-light-3 py-3 px-4"
            key={`lb-faq-${index}`}
            id={`lb-faq-${index}`}
            title={question.question || ""}
            content={question.answer || ""}
          />
        ))}
      </div>
    </Modal>
  );
};

export default LeaderboardDetailsModal;
