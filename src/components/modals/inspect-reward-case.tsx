import { Trans } from "@lingui/react/macro";
import { Key } from "lucide-react";
import Image from "next/image";
import React, { useEffect, useState, useMemo } from "react";
import { useShallow } from "zustand/react/shallow";

import {
  redeemRakeCaseForUser,
  redeemRankCaseForUser,
  fetchDailyCaseForUser,
} from "@/features/rewards/domain";
import ItemCard from "@/components/item-card";
import { Modal } from "@/components/modal";
import { useAppStore } from "@/features/app/store";
import type {
  CaseSkinInterface,
  CaseWithSkinsInterface,
  DailyCaseRiskType,
} from "@/features/battles/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import Clock from "@/icons/clock.svg";
import { getPriceColorKey } from "@/utils/price-to-color";
import GameSpinner from "@/components/new-spinner/unified-game-spinner";
import { SpinnerOverlay } from "@/components/new-spinner/spinner-overlay";

import { Button } from "../ui/button";

const formatItem = (item: CaseSkinInterface): CaseSkinInterface => ({
  ...item,
  id: Number(item.id),
  ticketStart: Number(item.ticketStart),
  ticketEnd: Number(item.ticketEnd),
  price: Number(item.price),
  name: String(item.name),
  imageUrl: String(item.imageUrl),
  odds: (Number(item.ticketEnd) - Number(item.ticketStart)) / 100000,
  color: item.color,
});

const InspectRewardCard = () => {
  const { closeModal, isOpen, data } = useModal(EModalType.INSPECT_REWARD_CASE);
  const { serverInfo } = useAppStore(
    useShallow((state) => ({ serverInfo: state.serverInfo })),
  );
  const [drops, setDrops] = useState<CaseSkinInterface[]>([]);
  const [isRedeeming, setIsRedeeming] = useState(false);
  const [isSpinning, setIsSpinning] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [spinRound, setSpinRound] = useState(0);

  // Reset state when modal closes/opens
  useEffect(() => {
    if (!isOpen) {
      setDrops([]);
      setIsRedeeming(false);
      setIsSpinning(false);
      setTimeRemaining(0);
      setSpinRound(0);
    } else if (data?.timer) {
      // Handle both date string format and time format (HH:MM)
      if (typeof data.timer === "string" && data.timer.includes(":")) {
        // Parse time format like "2:30"
        const [hours, minutes] = data.timer.split(":").map(Number);
        setTimeRemaining(hours * 3600 + minutes * 60);
      } else {
        // Handle date format
        const redeemTime = new Date(data.timer as string);
        const currentTime = new Date();
        const timeDiff = redeemTime.getTime() - currentTime.getTime();
        setTimeRemaining(Math.max(0, Math.floor(timeDiff / 1000)));
      }
    }
  }, [isOpen, data]);

  // Timer countdown
  useEffect(() => {
    if (!isOpen || !data?.timer || timeRemaining <= 0) return;
    const interval = setInterval(() => {
      setTimeRemaining((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, [isOpen, data, timeRemaining]);

  // Get all items in the case, handling all case types
  const getItems = () => {
    if (!data) return [];
    const casePrice =
      data?.caseInfo?.price || data?.price || data?.rakeCase?.price || 2.5;
    const items = data?.skins || data?.items || data?.rakeCase?.items || [];
    return items.map((item: CaseSkinInterface) =>
      formatItem({
        ...item,
        color: getPriceColorKey(item.price, casePrice) || "LIGHT_GRAY",
      }),
    );
  };

  // Build CaseWithSkinsInterface from modal data
  const caseData = useMemo<CaseWithSkinsInterface | null>(() => {
    if (!data) return null;
    const items = getItems();
    const price =
      data?.caseInfo?.price || data?.price || data?.rakeCase?.price || 2.5;
    return {
      id: Number(data.id) || 0,
      name: data.name || "Case",
      price,
      imageUrl: data.imageUrl || "",
      icon: data.icon || "",
      skins: items,
      color: data.color,
      description: data.description,
    } as unknown as CaseWithSkinsInterface;
  }, [data]);

  // Redeem case handler
  const handleRedeem = async () => {
    if (isRedeeming || isSpinning || timeRemaining > 0 || !data) return;
    if (data.isDepositCase && (!data.keys || data.keys === 0)) return;
    setIsRedeeming(true);
    setIsSpinning(true);
    let response;

    if (data.isDaily && data?.risk) {
      // Handle daily case redemption
      try {
        response = await fetchDailyCaseForUser(data.risk as DailyCaseRiskType);
        // For daily case, we would need an actual redeem endpoint
        // For now, simulate with the fetch response
        if (response?.data?.case?.items?.[0]) {
          const winningItem = response.data.case.items[0];
          const casePrice = data.price || 2.5;
          setDrops([
            {
              ...winningItem,
              color:
                getPriceColorKey(winningItem.price, casePrice) || "LIGHT_GRAY",
            },
          ]);
          setSpinRound((prev) => prev + 1);
        }
      } catch (error) {
        console.error("Failed to redeem daily case:", error);
        setIsRedeeming(false);
        setIsSpinning(false);
        return;
      }
    } else if (data.isDepositCase || data.rank) {
      const caseId = data.id;
      if (!caseId) {
        setIsRedeeming(false);
        setIsSpinning(false);
        return;
      }
      response = await redeemRankCaseForUser(Number(caseId));
      if (response?.data?.case?.skins?.[0]) {
        const winningItem = response.data.case.skins[0];
        const casePrice = data.price || 2.5;
        setDrops([
          {
            ...winningItem,
            color:
              getPriceColorKey(winningItem.price, casePrice) || "LIGHT_GRAY",
          },
        ]);
        setSpinRound((prev) => prev + 1);
      }
    } else {
      response = await redeemRakeCaseForUser(data.poolType as any);
      if (response?.data?.openedRakeCase?.skin) {
        const winningItem = response.data.openedRakeCase.skin;
        const casePrice = data.rakeCase?.price || 0;
        setDrops([
          {
            ...winningItem,
            color:
              getPriceColorKey(winningItem.price, casePrice) || "LIGHT_GRAY",
          },
        ]);
        setSpinRound((prev) => prev + 1);
      }
    }
    setIsRedeeming(false);
  };

  if (!serverInfo) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeModal}
      showHeader
      className="md:max-h-[850px] md:max-w-[1000px]"
      title={
        <div className="flex items-center gap-2">
          <Image
            src={data.imageUrl}
            alt="case"
            width={67}
            height={48}
            className="mr-2"
          />
          <span className="text-base">{data.name}</span>
        </div>
      }
    >
      <SpinnerOverlay
        isSpinning={isSpinning}
        vertical={false}
        className="!min-h-[270px]"
      >
        {caseData && (
          <GameSpinner
            state={{
              isGoldenSpin: false,
              isFastSpin: false,
              round: spinRound,
              drop: drops[0] || null,
            }}
            seat={0}
            crate={caseData}
            orientation="horizontal"
            gameMode="case"
            onFinish={() => setIsSpinning(false)}
          />
        )}
      </SpinnerOverlay>

      {!data?.inspecting && (
        <div className="mt-4 flex w-full flex-col items-center sm:relative sm:flex-row sm:justify-between">
          <Button
            onClick={handleRedeem}
            className="w-full sm:absolute sm:left-1/2 sm:mb-0 sm:w-auto sm:-translate-x-1/2"
            disabled={
              isRedeeming ||
              isSpinning ||
              timeRemaining > 0 ||
              (data?.isDepositCase && (!data?.keys || data?.keys === 0)) ||
              (!data?.isDepositCase &&
                !data?.rank &&
                !data?.isDaily &&
                data?.keys === 0)
            }
          >
            <Trans id="case.contains.open">Open Case</Trans>
          </Button>
          <div className="mt-2 flex w-full items-center justify-between sm:mt-0">
            <div className="z-10 flex items-center gap-4">
              {(data?.rank || data?.isDepositCase) && (
                <div className="flex items-center gap-3 rounded bg-dark-3 px-4 py-2 text-sm font-medium text-light-3">
                  <span>
                    <Trans id="case.contains.keys">Keys</Trans>
                  </span>
                  <span className="flex items-center gap-1 text-yellow-1">
                    <Key className="size-4" />
                    {data?.keys ?? 0}
                  </span>
                </div>
              )}
              {(timeRemaining > 0 || data?.initialTimer) && (
                <span className="flex items-center gap-1.5 text-sm font-medium text-light-3">
                  <Clock className="size-4" />
                  {timeRemaining > 0
                    ? timeRemaining >= 3600
                      ? `${Math.floor(timeRemaining / 3600)}h ${Math.floor((timeRemaining % 3600) / 60)}m`
                      : `${Math.floor(timeRemaining / 60)}m ${timeRemaining % 60}s`
                    : "Available"}
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="mt-4 flex w-full flex-col gap-3">
        <span className="text-xs font-semibold text-light-4">
          <Trans id="case.rewards.contains.items">Items in this case</Trans>
        </span>
        <div className="hide-scrollbar z-10 grid grid-cols-2 gap-3 overflow-auto sm:grid-cols-4 md:max-h-72 lg:grid-cols-5">
          {getItems()
            .sort(
              (a: CaseSkinInterface, b: CaseSkinInterface) => b.price - a.price,
            )
            .map((item: CaseSkinInterface, index: number) => (
              <ItemCard key={`${item.id}-${index}`} item={item} />
            ))}
        </div>
      </div>
    </Modal>
  );
};

export default InspectRewardCard;
