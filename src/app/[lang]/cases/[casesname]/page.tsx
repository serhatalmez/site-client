"use client";

import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { useState } from "react";
import { useShallow } from "zustand/react/shallow";

import CaseSpinner from "@/app/[lang]/cases/[casesname]/components/case-spinner";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/features/app/store";
import { BATTLES_QUERY_KEYS } from "@/features/battles/constants";
import {
  getCases,
  openDemoCaseDomain,
  openSoloCaseDomain,
} from "@/features/battles/domain";
import type { CaseSkinInterface } from "@/features/battles/types";
import { GameType } from "@/features/site/types";
import Coin from "@/icons/coin.svg";
import { cn } from "@/lib/utils";
import { commafy } from "@/utils/commafy";
import { trackBet } from "@/utils/google";
import { PRICE_COLORS } from "@/utils/price-to-color";

import CaseContain from "./case-contain";
import CaseDetail from "./case-detail";
import CaseHeader from "./case-header";
import CaseSpinnerArrows from "./components/arrows";

const CasePage = () => {
  const [caseAmount, setCaseAmount] = useState(1);
  const [drops, setDrops] = useState<CaseSkinInterface[]>([]);
  const [isSpinning, setIsSpinning] = useState(false);
  const [goldToggle, setGoldToggle] = useState(false);
  const [fastToggle, setFastToggle] = useState(false);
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

    const res = await openSoloCaseDomain(
      caseData.id,
      caseAmount,
      goldToggle,
      fastToggle,
    );

    if (!res.data) return;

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

      const finalItem: CaseSkinInterface = {
        ...(matchedSkin || {}),
        id: wonItem.id,
        name: wonItem.name,
        price: wonItem.price,
        imageUrl: wonItem.imageUrl,
        ticketStart: wonItem.ticketStart,
        ticketEnd: wonItem.ticketEnd,
        odds: matchedSkin?.odds || 0,
        color: matchedSkin?.color || PRICE_COLORS.LIGHT_GRAY,
      };

      return finalItem;
    });

    setIsSpinning(true);
    setTimeout(() => {
      if (window.triggerSpinnerAnimations) {
        newDrops.forEach((_, index) => {
          if (window.triggerSpinnerAnimations[index]) {
            window.triggerSpinnerAnimations[index]();
          }
        });
      }
    }, 50);
    setTimeout(
      () => {
        setIsSpinning(false);
      },
      fastToggle ? 5000 : 7000,
    );

    setDrops(newDrops);
  };

  const handleOpenDemoCase = async () => {
    if (!caseData?.id) return;

    const res = await openDemoCaseDomain(caseData.id, caseAmount);
    if (!res?.data) return;

    const newDrops = (
      res.data as unknown as { items: CaseSkinInterface[] }[]
    ).map((result) => {
      const wonItem = result.items[0];
      const matchedSkin = caseData.skins.find((skin) => skin.id === wonItem.id);

      const finalItem: CaseSkinInterface = {
        ...(matchedSkin || {}),
        id: wonItem.id,
        name: wonItem.name,
        price: wonItem.price,
        imageUrl: wonItem.imageUrl,
        ticketStart: wonItem.ticketStart,
        ticketEnd: wonItem.ticketEnd,
        odds: matchedSkin?.odds || 0,
        color: matchedSkin?.color || PRICE_COLORS.LIGHT_GRAY,
      };

      return finalItem;
    });

    setIsSpinning(true);
    setDrops(newDrops);

    setTimeout(() => {
      if (window.triggerSpinnerAnimations) {
        newDrops.forEach((_, index) => {
          if (window.triggerSpinnerAnimations[index]) {
            window.triggerSpinnerAnimations[index]();
          }
        });
      }
    }, 50);
    setTimeout(() => {
      setIsSpinning(false);
    }, 11000);
  };

  const { serverInfo } = useAppStore(
    useShallow((serverInfo) => ({ serverInfo: serverInfo.serverInfo })),
  );

  const useHorizontalLayout = caseAmount === 1;

  const maxSpinnerCount = 4;

  if (!caseData || !serverInfo) return null;
  return (
    <div className="main-padding flex size-full flex-col items-center gap-4 text-white">
      <CaseHeader
        goldToggle={goldToggle}
        setGoldToggle={setGoldToggle}
        fastToggle={fastToggle}
        setFastToggle={setFastToggle}
      />
      <div className="flex size-full flex-col items-stretch gap-4 md:flex-row">
        <div className="relative z-30 order-1 flex h-[300px] w-full rounded border-dark-1 bg-dark-2 md:order-2 md:h-auto md:flex-1">
          <CaseSpinnerArrows isVert={useHorizontalLayout} />

          <div
            key={`spinners-container-${caseAmount}`}
            className={cn("flex w-full flex-row ")}
          >
            {Array.from({ length: caseAmount }).map((_, index) => (
              <CaseSpinner
                key={`spinner-${caseAmount}-${index}`}
                drops={drops}
                seat={1}
                currentCase={caseData}
                serverInfo={serverInfo}
                publicSeed={""}
                orientation={useHorizontalLayout ? "horizontal" : "vertical"}
                spinnerIndex={index}
                goldToggle={goldToggle}
                fastSpin={fastToggle}
              />
            ))}
          </div>
        </div>

        <div className="order-2 flex h-auto w-full flex-col justify-between gap-4 bg-dark-2 md:order-1 md:h-auto md:w-[300px]">
          <div className="flex flex-1 items-center justify-center">
            <CaseDetail caseData={caseData} />
          </div>

          <div className="flex flex-row items-center px-4">
            {Array.from({ length: maxSpinnerCount }, (_, i) => i + 1).map(
              (amount) => (
                <Button
                  key={amount}
                  size="sm"
                  variant={caseAmount === amount ? "default" : "ghost"}
                  className="w-full"
                  onClick={() => {
                    setCaseAmount(amount);
                    setDrops([]);
                  }}
                  disabled={isSpinning}
                >
                  {amount}
                </Button>
              ),
            )}
          </div>

          <div className="flex flex-col items-center px-4 pb-4">
            <Button
              variant="green"
              className="w-full"
              onClick={handleOpenCase}
              disabled={isSpinning}
              requiresAuth
            >
              <div className="flex items-center gap-2">
                <span>Open for</span>
                <div className="flex items-center gap-0.5">
                  <Coin />
                  <span>{commafy(caseAmount * (caseData?.price ?? 0))}</span>
                </div>
              </div>
            </Button>
            <Button
              variant={"secondary"}
              className="w-full"
              onClick={handleOpenDemoCase}
              disabled={isSpinning}
              requiresAuth
            >
              Demo Spin
            </Button>
          </div>
        </div>
      </div>

      {caseData && <CaseContain caseData={caseData} />}
    </div>
  );
};

export default CasePage;
