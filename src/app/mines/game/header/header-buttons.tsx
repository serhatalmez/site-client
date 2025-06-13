import { VolumeOff } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { VolumeSliderSimple } from "@/components/volume-slider-simple";
import { EModalType } from "@/features/modal/types";
import { soundManager } from "@/features/sound/sound-manager";
import { useModal } from "@/hooks/useModal";
import LinkIcon from "@/icons/link.svg";
import Safety from "@/icons/safety.svg";

const HeaderButtons = () => {
  const { openModal } = useModal(EModalType.INFO_MODAL);
  const [soundOn, setSoundOn] = useState(true);

  const handleOpenModal = () => {
    // openModal({
    //   type: "ROULETTE",
    //   data: {
    //     id: round.id,
    //     game: "Spin",
    //     serverSeed: round.provablyFair.serverSeed,
    //     publicSeed: round.provablyFair.publicSeed,
    //     eosBlockId: round.provablyFair.eosBlockId,
    //     showPbSeed: false,
    //     showCreationTime: false,
    //   },
    // });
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
    <div className="right-0 flex w-full items-center  justify-end gap-1">
      <div className="relative flex cursor-pointer items-center gap-2">
        <div className="group relative flex cursor-pointer items-center gap-2 px-3">
          <div className="relative">
            <Button
              variant="ghost"
              size="icon"
              onClick={() =>
                navigator.clipboard.writeText(window.location.href)
              }
            >
              <LinkIcon className="size-5 text-light-2" />
            </Button>
          </div>
          {soundOn ? (
            <>
              <Button
                variant="ghost"
                size="icon"
                onClick={() =>
                  navigator.clipboard.writeText(window.location.href)
                }
              >
                <LinkIcon className="size-5 text-light-2" />
              </Button>
              <div className="absolute left-8 top-full mt-1  opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <VolumeSliderSimple className="flex w-[80px] text-light-2" />
              </div>
            </>
          ) : (
            <VolumeOff className="size-4 text-light-2" onClick={handleUnmute} />
          )}
        </div>
      </div>

      <div
        className="flex cursor-pointer items-center gap-1 px-3"
        onClick={handleOpenModal}
      >
        <Safety className="size-5 text-light-2" />
      </div>
    </div>
  );
};
export default HeaderButtons;
