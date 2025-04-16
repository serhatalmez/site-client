import { ChevronLeft } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { VolumeSlider } from "@/components/volume-slider";
import { Icons } from "@/constants/icons";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";

const CaseHeader = () => {
  const { openModal: openInfoModal } = useModal(EModalType.INFO_MODAL);

  return (
    <div className="flex items-center justify-between h-32 p-4 rounded size-full bg-dark-secondary">
      <div className="relative z-10 flex items-center gap-4 left">
        <Link href="/cases/" className="relative">
          <Button size={"sm-icon"} variant="secondary" className="relative">
            <ChevronLeft />
          </Button>
        </Link>
        <div className="flex items-center gap-2 font-medium text-foreground">
          <Icons.Cases className="size-5" />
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
          <Icons.Info />
        </Button>
      </div>
    </div>
  );
};

export default CaseHeader;
