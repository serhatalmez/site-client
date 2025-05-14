import { Volume2, VolumeOff } from "lucide-react";
import { useState } from "react";

import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import Info from "@/icons/info.svg";

import type { IRouletteRound } from "../../constants/types";
interface IHeaderButtonsProps {
  round: IRouletteRound;
}

const SpinHeaderButtons = ({ round }: IHeaderButtonsProps) => {
  const { openModal } = useModal(EModalType.INFO_MODAL);
  const [soundOn, setSoundOn] = useState(true);
  const handleOpenModal = () => {
    openModal({
      type: "ROULETTE",
      data: {
        id: round.id,
        game: "Spin",
        serverSeed: round.provablyFair.serverSeed,
        publicSeed: round.provablyFair.publicSeed,
        eosBlockId: round.provablyFair.eosBlockId,
        showPbSeed: false,
        showCreationTime: false,
      },
    });
  };

  const handleToggleSound = () => {
    setSoundOn((prev) => !prev);
    // Add logic to toggle sound in the game
  };

  return (
    <div className="z-50 flex w-fit items-center justify-end gap-2">
      <div
        className="flex cursor-pointer items-center gap-2 px-3"
        onClick={handleToggleSound}
      >
        {soundOn ? (
          <Volume2 className="size-4 text-light-3" />
        ) : (
          <VolumeOff className="size-4 text-light-3" />
        )}
        <div className="text-sm font-semibold text-light-3">
          {soundOn ? "Sound On" : "Sound Off"}
        </div>
      </div>
      <div
        className="flex cursor-pointer items-center gap-1 px-3"
        onClick={handleOpenModal}
      >
        <Info className="size-5 text-light-3" />
        <div className="text-sm font-semibold text-light-3">Fairness</div>
      </div>
    </div>
  );
};

export default SpinHeaderButtons;
