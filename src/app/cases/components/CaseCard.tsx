"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import { useModalContext } from "@/contexts/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";
import type { ICase } from "@/features/battles/types";
import { commafy } from "@/utils/commafy";

interface CaseCardProps {
  case: ICase;
}
const CaseCard = ({ case: crate }: CaseCardProps) => {
  const { toggleModal } = useModalContext();

  const handleInspector = () => {
    toggleModal(EModalType.CASE_INSPECTOR, "open", {
      crate: {
        imageUrl: crate.imageUrl,
        price: crate.price,
        name: crate.name,
        type: crate.type,
        items: crate.items?.map(
          (item: {
            skin: { id: any; name: any; imageUrl: any };
            odds: any;
            price: any;
            ticketEnd: any;
            ticketStart: any;
          }) => ({
            id: item.skin.id,
            name: item.skin.name,
            imageUrl: item.skin.imageUrl,
            odds: item.odds,
            price: item.price,
            ticketEnd: item.ticketEnd,
            ticketStart: item.ticketStart,
          }),
        ),
      },
    });
  };

  return (
    <div className="relative flex h-[270px] w-[210px] flex-col items-center justify-center gap-3 rounded-md border border-gray-17 bg-dark-secondary pb-2.5 transition hover:border-gold-main">
      <div
        className="relative mt-2.5 flex size-[200px] cursor-pointer items-center justify-center transition-all hover:rotate-6 hover:scale-105"
        onClick={handleInspector}
      >
        <Image
          className="z-1 absolute"
          src={crate.imageUrl}
          alt={crate.name}
          width={240}
          height={136}
          draggable={false}
        />
      </div>

      <div className="relative bottom-0 flex flex-col items-center gap-1">
        <span className="font-semibold text-white">{crate.name}</span>
        <span className="flex items-center justify-end font-semibold text-gold-main">
          <Icons.Coin className="mr-1.5 size-5" />
          {commafy(crate.price)}
        </span>
      </div>
    </div>
  );
};

export { CaseCard };
