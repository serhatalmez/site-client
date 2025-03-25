"use client";

import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { useMemo, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/features/app/store";
import { BATTLES_QUERY_KEYS } from "@/features/battles/constants";
import {
  getCases,
  openDemoCaseDomain,
  openSoloCaseDomain,
} from "@/features/battles/domain";
import type { ICaseSkin } from "@/features/battles/types";
import { GameType } from "@/features/site/types";
import { cn } from "@/lib/utils";
import { trackBet } from "@/utils/google";
import { PRICE_COLORS } from "@/utils/price-to-color";

import CaseContain from "./case-contain";
import CaseDetail from "./case-detail";
import CaseHeader from "./case-header";
import CaseSpinner from "./case-spinner";

const CasePage = () => {
  const [caseAmount, setCaseAmount] = useState(1);
  const [drops, setDrops] = useState<ICaseSkin[]>([]);
  const [isSpinning, setIsSpinning] = useState(false);

  const params = useParams();
  const caseName = decodeURIComponent(params.casesname as string).replace(
    /-/g,
    " ",
  );

  const { houseEdge } = useAppStore(
    useShallow(({ houseEdge }) => ({
      houseEdge,
    })),
  );

  const { data: casesData } = useQuery({
    queryKey: [BATTLES_QUERY_KEYS.GET_CASES],
    queryFn: getCases,
  });

  const caseData = casesData?.data?.find(
    (c) => c.name.toLowerCase() === caseName.toLowerCase(),
  );

  const handleOpenCase = async () => {
    if (!caseData?.id) return;

    const res = await openSoloCaseDomain(caseData.id, caseAmount);

    trackBet(
      res.data.transactionId,
      houseEdge.CASES,
      GameType.CASES,
      caseAmount * caseData.price,
    );

    if (!res?.data) return;
    setDrops([]);

    const newDrops = res.data.drops.map((result) => {
      const wonItem = result.items[0];
      const matchedSkin = caseData.skins.find((skin) => skin.id === wonItem.id);

      const finalItem: ICaseSkin = {
        ...(matchedSkin || {}),
        id: wonItem.id,
        name: wonItem.name,
        price: wonItem.price,
        imageUrl: wonItem.imageUrl,
        ticketStart: wonItem.ticketStart,
        ticketEnd: wonItem.ticketEnd,
        odds: matchedSkin?.odds || 0,
        rarity: matchedSkin?.rarity || "consumer",
        color: matchedSkin?.color || PRICE_COLORS.LIGHT_GRAY,
      };

      return finalItem;
    });

    setIsSpinning(true);

    setTimeout(() => {
      setIsSpinning(false);
    }, 9000);

    setDrops(newDrops);
  };

  const handleOpenDemoCase = async () => {
    if (!caseData?.id) return;

    const res = await openDemoCaseDomain(caseData.id, caseAmount);
    if (!res?.data) return;

    const newDrops = (res.data as unknown as { items: ICaseSkin[] }[]).map(
      (result) => {
        const wonItem = result.items[0];
        const matchedSkin = caseData.skins.find(
          (skin) => skin.id === wonItem.id,
        );

        const finalItem: ICaseSkin = {
          ...(matchedSkin || {}),
          id: wonItem.id,
          name: wonItem.name,
          price: wonItem.price,
          imageUrl: wonItem.imageUrl,
          ticketStart: wonItem.ticketStart,
          ticketEnd: wonItem.ticketEnd,
          odds: matchedSkin?.odds || 0,
          rarity: matchedSkin?.rarity || "consumer",
          color: matchedSkin?.color || PRICE_COLORS.LIGHT_GRAY,
        };

        return finalItem;
      },
    );

    setIsSpinning(true);
    setDrops(newDrops);

    setTimeout(() => {
      setIsSpinning(false);
    }, 11000);
  };

  const Spinners = useMemo(() => {
    return (
      <CaseSpinner drops={drops} caseData={caseData} amount={caseAmount} />
    );
  }, [caseAmount, caseData, drops]);

  return (
    <>
      <div className="z-0 flex size-full items-center justify-center">
        <div className="main-padding flex size-full flex-col items-center gap-4 text-white">
          <CaseHeader />
          <div className="flex size-full items-center gap-4">
            <div className="flex size-full flex-col-reverse justify-between gap-4 md:flex-row">
              {caseData && (
                <CaseDetail
                  caseData={caseData}
                  isSpinning={isSpinning}
                  caseAmount={caseAmount}
                  setCaseAmount={(amount) => {
                    setDrops([]);
                    setCaseAmount(amount);
                  }}
                  handleOpenCase={handleOpenCase}
                  handleOpenDemoCase={handleOpenDemoCase}
                />
              )}
              <div className="relative z-10 flex w-full gap-2 rounded border-gray-secondary bg-dark-secondary">
                {caseAmount > 1 ? (
                  <div
                    className={cn(
                      "absolute flex items-center justify-between overflow-visible size-full md:px-4",
                    )}
                  >
                    <div
                      className="size-4 rounded-md bg-white drop-shadow-lg max-md:-ml-3.5"
                      style={{
                        clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
                        transform: "rotate(90deg)",
                      }}
                    ></div>
                    <div
                      className="size-4 rounded-md bg-white drop-shadow-lg max-md:-mr-3.5"
                      style={{
                        clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
                        transform: "rotate(270deg)",
                      }}
                    ></div>
                  </div>
                ) : (
                  <div className="absolute flex size-full flex-col items-center justify-between overflow-visible py-4">
                    <div
                      className="size-4 rounded-md bg-white drop-shadow-lg"
                      style={{
                        clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
                        transform: "rotate(180deg)",
                      }}
                    ></div>
                    <div
                      className="size-4 rounded-md bg-white drop-shadow-lg"
                      style={{
                        clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
                        transform: "rotate(0deg)",
                      }}
                    ></div>
                  </div>
                )}

                {Spinners}
              </div>
            </div>
          </div>

          {caseData && <CaseContain caseData={caseData} />}
        </div>
      </div>
    </>
  );
};

export default CasePage;
