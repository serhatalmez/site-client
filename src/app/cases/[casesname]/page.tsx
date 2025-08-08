"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { useState } from "react";
import { useShallow } from "zustand/react/shallow";

import Spinner from "@/app/cases/[casesname]/components/case-spinner";
import { CaseSpinner } from "@/components/case-spinner";
import { Tabs } from "@/components/tabs";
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
import Bolt from "@/icons/bolt.svg";
import Coin from "@/icons/coin.svg";
import Demo from "@/icons/demo.svg";
import DiceNoBorder from "@/icons/dice_no_border.svg";
import { cn } from "@/lib/utils";
import { commafy } from "@/utils/commafy";
import { trackBet } from "@/utils/google";
import { PRICE_COLORS } from "@/utils/price-to-color";

import CaseContain from "./case-contain";
import CaseHeader from "./case-header";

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

  const { mutate: openCase, isPending } = useMutation({
    mutationFn: openSoloCaseDomain,
    onSuccess: (res) => {
      if (!res?.data || !caseData) return;

      trackBet(
        res?.data.transactionId,
        houseEdge.CASES,
        GameType.CASES,
        caseAmount * caseData.price,
      );

      const newDrops = res.data.drops.map((result) => {
        const wonItem = result.items[0];
        const matchedSkin = caseData.skins.find(
          (skin) => skin.id === wonItem.id,
        );

        const finalItem: CaseSkinInterface = {
          ...(matchedSkin || {}),
          ...wonItem,
          odds: matchedSkin?.odds || 0,
          color: matchedSkin?.color || PRICE_COLORS.LIGHT_GRAY,
        };

        return finalItem;
      });

      setIsSpinning(true);
      setTimeout(
        () => {
          setDrops(newDrops);

          if (window.triggerSpinnerAnimations) {
            newDrops.forEach((_, index) => {
              if (window.triggerSpinnerAnimations[index]) {
                window.triggerSpinnerAnimations[index]();
              }
            });
          }
        },
        drops.length > 0 ? 600 : 50,
      );
      setDrops([]);
      setTimeout(
        () => {
          setIsSpinning(false);
        },
        fastToggle ? 6000 : 10000,
      );
    },
  });

  const caseData = casesData?.data?.find(
    (c) => c.name.toLowerCase() === caseName.toLowerCase(),
  );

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
    }, 200);

    setTimeout(
      () => {
        setIsSpinning(false);
      },
      fastToggle ? 6000 : 10000,
    );
  };

  const { serverInfo } = useAppStore(
    useShallow((serverInfo) => ({ serverInfo: serverInfo.serverInfo })),
  );

  const useHorizontalLayout = caseAmount === 1;

  const maxSpinnerCount = 4;

  if (!caseData || !serverInfo) return null;
  return (
    <div className="main-padding flex size-full flex-col items-center gap-4 text-white">
      <CaseHeader caseData={caseData} />
      <div className="flex size-full flex-col items-stretch gap-4">
        <CaseSpinner isSpinning>
          <div
            key={`spinners-container-${caseAmount}`}
            className="pointer-events-none relative z-20 flex size-full items-center justify-center"
          >
            {Array.from({ length: caseAmount }).map((_, index) => (
              <Spinner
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
        </CaseSpinner>
        <div className="relative flex items-center justify-between gap-3 max-md:flex-col">
          {/* <div className="flex flex-row items-center">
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
          </div> */}
          <div className="flex items-center gap-2 max-md:w-full">
            <Tabs
              tabs={Array.from({ length: maxSpinnerCount }, (_, i) => ({
                name: `${i + 1}`,
                content: null,
              }))}
              buttonClassName="!px-4"
              tabsClassName="bg-dark-3 w-full"
              containerClassName="md:w-auto max-md:w-full"
              disabled={isSpinning || isPending}
              currentIndex={caseAmount - 1}
              showContent={false}
              onTabChange={(index) => {
                setCaseAmount(index + 1);
                setDrops([]);
              }}
            />
            <Button
              variant={fastToggle ? "toggleEnabled" : "toggleDisabled"}
              size={"icon"}
              onClick={() => setFastToggle(!fastToggle)}
              disabled={isSpinning || isPending}
            >
              <Bolt className="size-4" />
            </Button>
            <Button
              variant={goldToggle ? "toggleEnabled" : "toggleDisabled"}
              size={"icon"}
              onClick={() => setGoldToggle(!goldToggle)}
              disabled={isSpinning || isPending}
            >
              <DiceNoBorder />
            </Button>
          </div>

          <Button
            variant="green"
            className="z-20 flex items-center justify-center gap-1 px-6 max-md:w-full md:absolute md:left-1/2 md:-translate-x-1/2"
            onClick={() => {
              if (!caseData.id) return;

              openCase({
                caseId: caseData.id,
                amount: caseAmount,
                isGolden: goldToggle,
                isFastSpin: fastToggle,
              });
            }}
            disabled={isSpinning || !caseData.id}
            requiresAuth
            loading={isPending}
          >
            <div className="flex items-center gap-3">
              <span>Open Case</span>
              <div className="flex items-center gap-1.5">
                <Coin className="size-3.5" />
                <span>{commafy(caseAmount * (caseData?.price ?? 0))}</span>
              </div>
            </div>
          </Button>
          <Button
            variant={"ghost"}
            className="max-md:w-full"
            onClick={handleOpenDemoCase}
            disabled={isSpinning}
            requiresAuth
          >
            <Demo className="size-4" />
            Demo Spin
          </Button>
        </div>
      </div>

      {caseData && <CaseContain caseData={caseData} />}
    </div>
  );
};

export default CasePage;
