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
          <Button variant="ghost" className="relative">
            <ChevronLeft />
            <Trans id="case.back">Back</Trans>
          </Button>
        </Link>
      </div>
      {/* center case */}
      <div className="absolute left-1/2 top-1/2 z-20 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center gap-1 pr-6">
        <Image
          src={caseData.imageUrl}
          alt={caseData.name}
          width={100}
          height={100}
          className="object-cover pb-4"
          draggable={false}
          unoptimized
          loading="eager"
        />
        <h1 className="font-semibold text-lg text-light-1 -ml-1">
          {caseData.name}
        </h1>
      </div>
      <div className="flex gap-2">
        <VolumeSlider className="relative w-max" buttonSize="icon" left />
        <Button
          variant="ghost"
          size="icon"
          onClick={() => openInfoModal({ type: "CASE" })}
        >
          <Info className="!size-5" />
        </Button>
      </div>
    </div>
  );
};

export default CaseHeader;
