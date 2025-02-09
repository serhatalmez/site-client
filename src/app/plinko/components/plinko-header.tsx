import { ChevronLeft } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { VolumeSlider } from "@/components/volume-slider";
import { Icons } from "@/constants/icons";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";

const PlinkoHeader = () => {
  const { openModal: openInfoModal } = useModal(EModalType.INFO_MODAL);

  return (
    <div className="flex size-full items-center justify-between rounded bg-dark-secondary p-4">
      <div className="left relative z-10 flex items-center gap-4">
        <Link href="/cases/" className="relative">
          <Button size={"sm-icon"} variant="secondary" className="relative">
            <ChevronLeft />
          </Button>
        </Link>
        <div className="flex items-center gap-2 font-medium  text-foreground">
          <Icons.Coinflip className="size-5" />
          <span className="text-[#F0F2F5]">Plinko</span>
        </div>
      </div>
      <div className="flex gap-2">
        <VolumeSlider className="relative w-max" buttonSize="sm-icon" left />
        <Button
          variant="secondary"
          size="sm-icon"
          onClick={() => openInfoModal({ type: "PLINKO" })}
        >
          <Icons.Info />
        </Button>
      </div>
    </div>
  );
};

export default PlinkoHeader;
