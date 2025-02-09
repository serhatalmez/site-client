import { ChevronLeft } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { VolumeSlider } from "@/components/volume-slider";
import { Icons } from "@/constants/icons";
import { useCoinflipContext } from "@/contexts/CoinflipContext";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";

const CoinflipHeader = () => {
  const { openModal: openInfoModal } = useModal(EModalType.INFO_MODAL);
  const { openModal: openCoinflipCreateModal } = useModal(
    EModalType.COINFLIP_CREATE,
  );

  const { activeCoinflips } = useCoinflipContext();

  return (
    <div className="flex size-full justify-between rounded bg-dark-secondary p-4 max-md:flex-col max-md:gap-3 md:items-center">
      <div className="left relative z-10 flex items-center gap-4">
        <Link href="/" className="relative">
          <Button size={"sm-icon"} variant="secondary" className="relative">
            <ChevronLeft />
          </Button>
        </Link>
        <div className="flex items-center gap-2 font-medium  text-foreground">
          <Icons.Coinflip className="size-5" />
          <span className="text-[#F0F2F5]">
            {activeCoinflips.length} Coinflips
          </span>
        </div>
        <div className="ml-auto flex gap-2 md:hidden">
          <VolumeSlider className="relative w-max" buttonSize="sm-icon" left />
          <Button
            variant="secondary"
            size="sm-icon"
            onClick={() => openInfoModal({ type: "COINFLIP" })}
          >
            <Icons.Info />
          </Button>
        </div>
      </div>

      <div className="flex gap-2 max-md:w-full">
        <div className="hidden gap-2 md:flex">
          <VolumeSlider className="relative w-max" buttonSize="sm-icon" left />
          <Button
            variant="secondary"
            size="sm-icon"
            onClick={() => openInfoModal({ type: "COINFLIP" })}
          >
            <Icons.Info />
          </Button>
        </div>
        <Button
          variant={"default"}
          size={"sm"}
          onClick={openCoinflipCreateModal}
          className="w-full md:w-32"
        >
          Create Coinflip
        </Button>
      </div>
    </div>
  );
};

export default CoinflipHeader;
