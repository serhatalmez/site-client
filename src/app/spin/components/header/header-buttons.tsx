import { Volume2, VolumeOff } from "lucide-react";
import { useEffect, useState } from "react";

import { EModalType } from "@/features/modal/types";
import { soundManager } from "@/features/sound/sound-manager";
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

  useEffect(() => {
    const isVolumeOn = soundManager.getGlobalVolume() > 0;
    setSoundOn(isVolumeOn);
  }, []);

  const handleToggleSound = () => {
    setSoundOn((prev) => !prev);
    soundManager.setGlobalVolume(soundOn ? 0 : 1);
    window.dispatchEvent(new Event("volumeChange"));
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
