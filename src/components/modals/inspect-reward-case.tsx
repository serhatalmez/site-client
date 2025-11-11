import { Trans } from "@lingui/react/macro";
import { Key } from "lucide-react";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import CaseSpinner from "@/app/(csgold)/cases/[casesname]/components/case-spinner";
import {
  redeemRakeCaseForUser,
  redeemRankCaseForUser,
} from "@/app/(csgold)/rewards/api/rewards-api";
import ItemCard from "@/components/item-card";
import { Modal } from "@/components/modal";
import { useAppStore } from "@/features/app/store";
import type { CaseSkinInterface } from "@/features/battles/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import Clock from "@/icons/clock.svg";
import { getPriceColorKey } from "@/utils/price-to-color";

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
  const [timeRemaining, setTimeRemaining] = useState(0);

  // Reset state when modal closes/opens
  useEffect(() => {
    if (!isOpen) {
      setDrops([]);
      setIsRedeeming(false);
      setTimeRemaining(0);
    } else if (data?.timer) {
      const redeemTime = new Date(data.timer);
      const currentTime = new Date();
      const timeDiff = redeemTime.getTime() - currentTime.getTime();
      setTimeRemaining(Math.max(0, Math.floor(timeDiff / 1000)));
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

  // Format case data for spinner
  const formatCaseData = () => {
    if (!data) return null;
    return {
      id: data.id || Math.random(),
      name: data.name || "Deposit Case",
      price: data.price || 2.5,
      skins: getItems(),
      imageUrl: data.imageUrl,
      volatility: data.volatility || "medium",
      tags: [],
      createdAt: new Date(),
      updatedAt: new Date(),
      amount: 1,
      isRankCase: !!data.rank,
    };
  };

  // Redeem case handler
  const handleRedeem = async () => {
    if (isRedeeming || timeRemaining > 0 || !data) return;
    if (data.isDepositCase && (!data.keys || data.keys === 0)) return;
    setIsRedeeming(true);
    let response;

    if (data.isDepositCase || data.rank) {
      const caseId = data.id;
      if (!caseId) {
        setIsRedeeming(false);
        return;
      }
      response = await redeemRankCaseForUser(caseId);
      if (response?.data?.items?.[0]) {
        const winningItem = response.data.items[0];
        setDrops([
          {
            ...winningItem,
            color:
              getPriceColorKey(winningItem.price, data.price || 2.5) ||
              "LIGHT_GRAY",
          },
        ]);
      }
    } else {
      response = await redeemRakeCaseForUser(data.poolType);
      if (response?.data?.openedRakeCase?.skin) {
        const winningItem = response.data.openedRakeCase.skin;
        setDrops([
          {
            ...winningItem,
            color:
              getPriceColorKey(winningItem.price, data.rakeCase?.price || 0) ||
              "LIGHT_GRAY",
          },
        ]);
      }
    }
    setTimeout(() => {
      window.triggerSpinnerAnimations?.[0]?.();
    }, 50);
    setIsRedeeming(false);
  };

  if (!serverInfo) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeModal}
      showHeader
      className="size-full md:max-h-[850px] md:max-w-[1000px]"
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
      <div
        className="relative rounded-2xl p-[2px]"
        style={{
          background:
            "linear-gradient(to right, #E4A50C 0%, transparent 10%, transparent 90%, #E4A50C 100%)",
        }}
      >
        <div className="relative rounded-2xl bg-dark-4 p-2">
          <div className="relative rounded-lg bg-dark-2 p-px">
            <div className="relative flex h-[270px] w-full items-center overflow-hidden rounded-[calc(0.5rem-1px)] bg-[#1B1C26]">
              <CaseSpinner
                drops={drops}
                currentCase={formatCaseData()}
                seat={1}
                publicSeed=""
                serverInfo={serverInfo}
                orientation="horizontal"
                spinnerIndex={0}
              />
            </div>
          </div>
        </div>
      </div>

      {!data?.inspecting && (
        <div className="mt-6 flex w-full flex-col items-center sm:relative sm:flex-row sm:justify-between">
          <Button
            onClick={handleRedeem}
            className="w-full sm:absolute sm:left-1/2 sm:mb-0 sm:w-auto sm:-translate-x-1/2"
            size="sm"
            disabled={
              isRedeeming ||
              timeRemaining > 0 ||
              (data?.isDepositCase && (!data?.keys || data?.keys === 0)) ||
              (!data?.isDepositCase && !data?.rank && data?.keys === 0)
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
        <span className="text-sm font-semibold text-light-3">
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
