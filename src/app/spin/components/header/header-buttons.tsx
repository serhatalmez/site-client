import { Trans } from "@lingui/react/macro";
import { Volume2, VolumeOff } from "lucide-react";
import { useState } from "react";

import { VolumeSliderSimple } from "@/components/volume-slider-simple";
import { EModalType } from "@/features/modal/types";
import { soundManager } from "@/features/sound/sound-manager";
import type { RouletteRound } from "@/features/spin/types";
import { useModal } from "@/hooks/useModal";
import Info from "@/icons/info.svg";

interface IHeaderButtonsProps {
  round: RouletteRound;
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

  const handleMute = () => {
    setSoundOn((prev) => !prev);
    soundManager.toggleMuteOn();

    window.dispatchEvent(new Event("volumeChange"));
  };

  const handleUnmute = () => {
    setSoundOn((prev) => !prev);
    soundManager.toggleMuteOff();

    window.dispatchEvent(new Event("volumeChange"));
  };

  return (
    // to stop shifting i set the width
    <div className="z-50 flex w-[265px] items-center justify-between gap-2">
      <div className="relative flex cursor-pointer items-center gap-2">
        <div className="group relative flex cursor-pointer items-center gap-2 px-3">
          {soundOn ? (
            <>
              <Volume2 className="size-4 text-light-3" onClick={handleMute} />
              <div className="absolute left-0 top-full mt-1  opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <VolumeSliderSimple className="flex w-[114px] text-light-3" />
              </div>
            </>
          ) : (
            <VolumeOff className="size-4 text-light-3" onClick={handleUnmute} />
          )}
          <div className="text-sm font-semibold text-light-3">
            {soundOn ? (
              <Trans id="spin.header.button.soundOn">Sound On</Trans>
            ) : (
              <Trans id="spin.header.button.soundOff">Sound Off</Trans>
            )}
          </div>
        </div>
      </div>

      {/* Rest unchanged */}
      <div
        className="flex cursor-pointer items-center gap-1 px-3"
        onClick={handleOpenModal}
      >
        <Info className="size-5 text-light-3" />
        <div className="text-sm font-semibold text-light-3">
          <Trans id="spin.header.button.fairness">Fairness</Trans>
        </div>
      </div>
    </div>
  );
};
export default SpinHeaderButtons;
