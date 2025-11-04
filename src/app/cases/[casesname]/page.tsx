"use client";

import { Trans } from "@lingui/react/macro";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { useCallback, useMemo, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { SpinnerOverlay } from "@/components/spinner-overlay";
import { Tabs } from "@/components/tabs";
import { Button } from "@/components/ui/button";
import GameSpinner from "@/components/unified-game-spinner";
import { SOUND_KEYS } from "@/features/app/constants/sounds";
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
import { commafy } from "@/utils/commafy";
import { trackBet } from "@/utils/google";
import { PRICE_COLORS } from "@/utils/price-to-color";

import CaseContain from "./case-contain";
import CaseHeader from "./case-header";

const CasePage = () => {
  const [caseAmount, setCaseAmount] = useState(1);
  const [drops, setDrops] = useState<CaseSkinInterface[]>([]);
  const [roundId, setRoundId] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [goldToggle, setGoldToggle] = useState(false);
  const [fastToggle, setFastToggle] = useState(false);
  const params = useParams();

  const caseName = useMemo(
    () => decodeURIComponent(params.casesname as string).replace(/-/g, " "),
    [params.casesname],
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

  const { mutate: openCase, isPending: openCaseIsPending } = useMutation({
    mutationFn: openSoloCaseDomain,
    onSuccess: (res) => {
      if (!res?.data || !caseData) return;

      trackBet(
        res?.data.transactionId,
        houseEdge.CASES,
        GameType.CASES,
        caseAmount * caseData.price,
      );

      setRoundId(res.data.transactionId || 0);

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
      setDrops(newDrops);
    },
  });

  const { mutate: openDemoCase, isPending: openDemoCaseIsPending } =
    useMutation({
      mutationFn: openDemoCaseDomain,
      onSuccess: (res) => {
        if (!res?.data || !caseData) return;

        setRoundId(res.data.transactionId || 0);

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
        setDrops(newDrops);
      },
    });

  const isPending = openCaseIsPending || openDemoCaseIsPending;

  const caseData = useMemo(() => {
    return casesData?.data?.find(
      (c) => c.name.toLowerCase() === caseName.toLowerCase(),
    );
  }, [casesData, caseName]);

  const useHorizontalLayout = caseAmount === 1;

  const maxSpinnerCount = 4;

  const handleSpinnerFinish = useCallback(() => {
    setIsSpinning(false);
    setDrops([]);
  }, []);

  const tabs = useMemo(() => {
    return Array.from({ length: maxSpinnerCount }, (_, i) => ({
      name: `${i + 1}`,
      content: null,
    }));
  }, [maxSpinnerCount]);

  const onTabChange = useCallback(
    (index: number) => {
      setCaseAmount(index + 1);
      setDrops([]);
    },
    [setCaseAmount, setDrops],
  );

  if (!caseData) return null;

  function waitForOtherGold(index: number) {
    return (() => {
      const thisDrop = drops[index];
      const isThisGold = !!(
        goldToggle &&
        caseData?.price &&
        thisDrop &&
        thisDrop.price >= (caseData.price || 0) * 3
      );
      return !isThisGold;
    })();
  }

  return (
    <div className="main-padding flex size-full flex-col items-center gap-4 text-white">
      <CaseHeader caseData={caseData} />
      <div className="flex size-full flex-col items-stretch gap-4">
        <SpinnerOverlay vertical={!useHorizontalLayout}>
          <div
            key={`spinners-container-${caseAmount}`}
            className="pointer-events-none relative z-20 flex size-full items-center justify-center"
          >
            {Array.from({ length: caseAmount }).map((_, index) => (
              <GameSpinner
                key={`spinner-${caseAmount}-${index}`}
                gameMode="case"
                drop={drops[index]}
                round={roundId}
                seat={index}
                crate={caseData}
                orientation={useHorizontalLayout ? "horizontal" : "vertical"}
                isGoldenSpin={goldToggle}
                isFastSpin={fastToggle}
                waitForOtherGold={waitForOtherGold(index)}
                onFinish={handleSpinnerFinish}
              />
            ))}
          </div>
        </SpinnerOverlay>
        <div className="relative flex items-center justify-between gap-3 max-md:flex-col">
          <div className="flex items-center gap-2 max-md:w-full">
            <Tabs
              tabs={tabs}
              buttonClassName="!px-4"
              tabsClassName="w-full"
              containerClassName="md:w-auto max-md:w-full"
              disabled={isSpinning || isPending}
              currentIndex={caseAmount - 1}
              showContent={false}
              onTabChange={onTabChange}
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
              <DiceNoBorder className="!size-5" />
            </Button>
          </div>

          <Button
            variant="default"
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
            sound={SOUND_KEYS.BATTLE_BUTTON_CLICK}
          >
            <div className="flex items-center gap-3">
              <span>
                {" "}
                <Trans id="case.buttons.open">Open Case</Trans>
              </span>
              <div className="flex items-center gap-1.5">
                <Coin className="size-3.5" />
                <span>{commafy(caseAmount * (caseData?.price ?? 0))}</span>
              </div>
            </div>
          </Button>
          <Button
            variant={"ghost"}
            className="max-md:w-full"
            onClick={() => {
              if (!caseData.id) return;

              openDemoCase({
                caseId: caseData.id,
                amount: caseAmount,
              });
            }}
            loading={openDemoCaseIsPending}
            disabled={isSpinning}
            requiresAuth
          >
            <Demo className="size-4" />
            <Trans id="case.buttons.demo">Demo Spin</Trans>
          </Button>
        </div>
      </div>

      {caseData && <CaseContain caseData={caseData} />}
    </div>
  );
};

export default CasePage;
