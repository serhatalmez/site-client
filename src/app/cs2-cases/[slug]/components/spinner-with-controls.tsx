"use client";

import { useAppStore } from "@/features/app/store";
import { openDemoCase, openSoloCase } from "@/features/battles/domain";
import {
  CaseSkinInterface,
  CaseWithSkinsInterface,
} from "@/features/battles/types";
import { GameType } from "@/features/site/types";
import Dice from "@/icons/dice.svg";
import { trackBet } from "@/utils/google";
import { PRICE_COLORS } from "@/utils/price-to-color";
import { useMutation } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { useState } from "react";
import { useShallow } from "zustand/react/shallow";
// import Spinner from "./case-spinner";
import { shouldUseGoldItem } from "@/app/battles/lib/spinner";
import { Imgproxy } from "@/components/imgproxy";
import { SpinnerOverlay } from "@/components/new-spinner/spinner-overlay";
import GameSpinner from "@/components/new-spinner/unified-game-spinner";
import { Tabs } from "@/components/tabs";
import { Button } from "@/components/ui/button";
import Bolt from "@/icons/bolt.svg";
import Coin from "@/icons/coin.svg";
import Demo from "@/icons/demo.svg";
import Logo from "@/icons/logo.svg";
import { commafy } from "@/utils/commafy";
import { Trans } from "@lingui/react/macro";
import Image from "next/image";

const SpinnerWithControls = ({
  caseData,
}: {
  caseData?: CaseWithSkinsInterface;
}) => {
  const [caseAmount, setCaseAmount] = useState(1);

  const [state, setState] = useState({
    isGoldenSpin: false,
    isFastSpin: false,
    drops: [] as CaseSkinInterface[],
    round: 0,
    isSpinning: false,
    anyGoldenSpin: false,
  });

  const isHorizontal = caseAmount < 2;

  const { houseEdge, serverInfo } = useAppStore(
    useShallow(({ houseEdge, serverInfo }) => ({
      houseEdge,
      serverInfo,
    })),
  );

  if (!serverInfo) return null;

  const { mutate: openCase, isPending } = useMutation({
    mutationFn: openSoloCase,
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

      const anyGoldenSpin = newDrops.some((item) =>
        shouldUseGoldItem(item, caseData.price),
      );

      setState((prev) => ({
        ...prev,
        round: res.data?.transactionId || 0,
        drops: newDrops,
        isSpinning: true,
        anyGoldenSpin: anyGoldenSpin,
      }));

      setTimeout(
        () => {
          setState((prev) => ({
            ...prev,
            isSpinning: false,
            drops: [],
          }));
        },
        ((state.isFastSpin
          ? serverInfo.caseTimings.FAST_SPIN
          : serverInfo.caseTimings.NORMAL_SPIN) || 8000) +
          (anyGoldenSpin
            ? serverInfo.caseTimings.NORMAL_SPIN +
              serverInfo.caseTimings.GOLDEN_ANIMATION
            : 0) || 8000,
      );
    },
  });

  const { mutate: openDemoCaseM, isPending: demoLoading } = useMutation({
    mutationFn: openDemoCase,
    onSuccess: (res) => {
      if (!res?.data || !caseData) return;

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

      const anyGoldenSpin = newDrops.some((item) =>
        shouldUseGoldItem(item, caseData.price),
      );

      setState((prev) => ({
        ...prev,
        round: res.data?.transactionId || 0,
        drops: newDrops,
        isSpinning: true,
        anyGoldenSpin: anyGoldenSpin,
      }));

      setTimeout(
        () => {
          setState((prev) => ({
            ...prev,
            isSpinning: false,
            drops: [],
          }));
        },
        ((state.isFastSpin
          ? serverInfo.caseTimings.FAST_SPIN
          : serverInfo.caseTimings.NORMAL_SPIN) || 8000) +
          (anyGoldenSpin
            ? serverInfo.caseTimings.NORMAL_SPIN +
              serverInfo.caseTimings.GOLDEN_ANIMATION
            : 0) || 8000,
      );
    },
  });

  if (!caseData) {
    return null;
  }

  return (
    <div className="grid w-full grid-cols-[1fr_4fr] gap-4 max-md:grid-cols-1">
      <div className="relative flex min-w-[300px] flex-col rounded-lg bg-dark-1 p-4">
        <div className="flex flex-col items-center gap-2">
          <div className="text-center text-lg font-semibold">
            {caseData?.name}
          </div>
          <Imgproxy
            id={`case-${caseData.id}`}
            src={caseData.imageUrl}
            alt={caseData.name}
            className="z-1 relative -mt-3 w-52 pb-4"
          />
        </div>

        <div className="flex h-auto w-full items-center gap-2">
          <Tabs
            tabs={Array.from({ length: 4 }, (_, i) => ({
              name: `${i + 1}`,
              content: null,
            }))}
            buttonClassName="!px-4"
            containerClassName="w-full"
            variant="dark"
            disabled={state.isSpinning || isPending}
            currentIndex={caseAmount - 1}
            showContent={false}
            onTabChange={(index) => {
              setCaseAmount(index + 1);
              setState((prev) => ({ ...prev, drops: [] }));
            }}
          />
        </div>

        <div className="mt-4 flex flex-col gap-2">
          <Button
            variant="green"
            needsAuth
            className="z-20 flex w-full items-center justify-center"
            onClick={() => {
              if (!caseData.id) return;

              openCase({
                caseId: caseData.id,
                amount: caseAmount,
                isGolden: state.isGoldenSpin,
                isFastSpin: state.isFastSpin,
              });
            }}
            disabled={state.isSpinning || !caseData.id}
            loading={isPending}
          >
            <span>
              {" "}
              <Trans id="case.buttons.open">Open Case</Trans>
            </span>
            <div className="flex items-center gap-1">
              <Coin className="size-3.5" />
              <span>{commafy(caseAmount * (caseData?.price ?? 0))}</span>
            </div>
          </Button>
          <div className="flex items-center gap-2">
            <Button
              variant={state.isFastSpin ? "toggleEnabled" : "toggleDisabled"}
              size={"icon"}
              className="shrink-0"
              needsAuth
              onClick={() =>
                setState((prev) => ({ ...prev, isFastSpin: !prev.isFastSpin }))
              }
              disabled={state.isSpinning || isPending}
            >
              <Bolt className="size-4" />
            </Button>
            <Button
              variant={state.isGoldenSpin ? "toggleEnabled" : "toggleDisabled"}
              size={"icon"}
              className="shrink-0"
              onClick={() =>
                setState((prev) => ({
                  ...prev,
                  isGoldenSpin: !prev.isGoldenSpin,
                }))
              }
              disabled={state.isSpinning || isPending}
            >
              <Dice className="size-4 text-light-4" />
            </Button>
            <Button
              needsAuth
              variant={"ghost"}
              size={"sm"}
              className="w-full"
              onClick={() => {
                if (!caseData.id) return;

                openDemoCaseM({
                  caseId: caseData.id,
                  amount: caseAmount,
                  isGolden: state.isGoldenSpin,
                  isFastSpin: state.isFastSpin,
                });
              }}
              loading={demoLoading}
              disabled={state.isSpinning}
            >
              <Demo className="size-4" />
              <Trans id="case.buttons.demo">Demo Spin</Trans>
            </Button>
          </div>
        </div>
      </div>
      <SpinnerOverlay vertical={!isHorizontal} isSpinning>
        {Array.from({ length: caseAmount }).map((_, index) => (
          <GameSpinner
            key={`spinner-${caseAmount}-${index}`}
            state={{
              isGoldenSpin: state.isGoldenSpin,
              isFastSpin: state.isFastSpin,
              round: state.round,
              drop: state.drops[index],
            }}
            waitForOtherGold={state.anyGoldenSpin}
            seat={index}
            crate={caseData}
            orientation={isHorizontal ? "horizontal" : "vertical"}
            gameMode="case"
          />
        ))}
      </SpinnerOverlay>
    </div>
  );
};

export { SpinnerWithControls };
