import { ChevronLeft } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { VolumeSlider } from "@/components/volume-slider";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import Cases from "@/icons/cases.svg";
import Info from "@/icons/info.svg";
const CaseHeader = () => {
  const { openModal: openInfoModal } = useModal(EModalType.INFO_MODAL);

  return (
    <div className="flex size-full h-32 items-center justify-between rounded bg-dark-2 p-4">
      <div className="left relative z-10 flex items-center gap-4">
        <Link href="/cases/" className="relative">
          <Button size={"sm-icon"} variant="secondary" className="relative">
            <ChevronLeft />
          </Button>
        </Link>
        <div className="flex items-center gap-2 font-medium text-foreground">
          <Cases className="size-5" />
          <span className="text-[#F0F2F5]">Case Opening</span>
        </div>
      </div>
      <div className="flex gap-2">
        <VolumeSlider className="relative w-max" buttonSize="sm-icon" left />
        <Button
          variant="secondary"
          size="sm-icon"
          onClick={() => openInfoModal({ type: "CASE" })}
        >
          <Info className="text-light-3" />
        </Button>
      </div>
    </div>
  );
};

export default CaseHeader;
