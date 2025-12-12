import { Trans } from "@lingui/react/macro";
import { ChevronLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { VolumeSlider } from "@/components/volume-slider";
import type { CaseWithSkinsInterface } from "@/features/battles/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import Info from "@/icons/info.svg";

interface CaseHeaderProps {
  caseData: CaseWithSkinsInterface;
}

const CaseHeader = ({ caseData }: CaseHeaderProps) => {
  const { openModal: openInfoModal } = useModal(EModalType.INFO_MODAL);

  return (
    <div className="relative flex size-full items-center justify-between">
      <div className="left relative z-10 flex items-center gap-4">
        <Link href="/cases/" className="relative">
          <Button variant="ghost" className="relative" size={"sm"}>
            <ChevronLeft />
            <Trans id="case.back">Back</Trans>
          </Button>
        </Link>
      </div>
      {/* center case */}

      <div className="flex gap-2">
        <VolumeSlider className="relative w-max" buttonSize="sm-icon" left />
        <Button
          variant="ghost"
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
