/* eslint-disable react-hooks/exhaustive-deps */
import { Key } from "lucide-react";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import ItemCard from "@/app/battles/[id]/components/item-cards/item-card";
import CaseSpinner from "@/app/cases/[casesname]/components/case-spinner";
import {
  redeemRakeCaseForUser,
  redeemRankCaseForUser,
} from "@/app/rewards/api/rewards-api";
import { Modal } from "@/components/modal";
import { Icons } from "@/constants/icons";
import { useAppStore } from "@/features/app/store";
import type { CaseSkinInterface } from "@/features/battles/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import { getPriceColorKey } from "@/utils/price-to-color";

import { Button } from "../ui/button";

const ASSETS = {
  RAKEBACK_CASE: "/assets/rewards/rake.webp",
  getRankCaseImage: (rank: string) =>
    `https://cdn.csgold.bet/assets/v2/rewards/${rank.toLowerCase()}.png`,
};

const formatItem = (item: CaseSkinInterface): CaseSkinInterface => {
  const ticketStart = Number(item.ticketStart);
  const ticketEnd = Number(item.ticketEnd);

  return {
    id: Number(item.id),
    ticketStart,
    ticketEnd,
    price: Number(item.price),
    name: String(item.name),
    imageUrl: String(item.imageUrl),
    odds: (ticketEnd - ticketStart) / 100000,
    color: item.color,
  };
};

const InspectRewardCard = () => {
  const { closeModal, isOpen, data } = useModal(EModalType.INSPECT_REWARD_CASE);
  const { serverInfo } = useAppStore(
    useShallow((serverInfo) => ({ serverInfo: serverInfo.serverInfo })),
  );

  const [drops, setDrops] = useState<CaseSkinInterface[]>([]);
  const [isRedeeming, setIsRedeeming] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(0);

  const [isGoldenSpinEnabled, setIsGoldenSpinEnabled] = useState(false);
  const [isFastSpinEnabled, setIsFastSpinEnabled] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setDrops([]);
      setIsRedeeming(false);
      setTimeRemaining(0);
    } else if (data) {
      if (data.response.data.timer) {
        const redeemTime = new Date(data.response.data.timer);
        const currentTime = new Date();
        const timeDiff = redeemTime.getTime() - currentTime.getTime();
        const redeemTimeInSeconds = Math.floor(timeDiff / 1000);
        setTimeRemaining(redeemTimeInSeconds);
        if (redeemTimeInSeconds <= 0) {
          setTimeRemaining(0);
        }
      } else {
        setTimeRemaining(0);
      }

      // Check if golden spin and fast spin should be enabled
      setIsGoldenSpinEnabled(data.isGoldenSpin === true);
      setIsFastSpinEnabled(data.isFastSpin === true);
    }
  }, [isOpen, data]);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isOpen && data?.response?.data?.timer && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining((prevTime) => {
          if (prevTime <= 1) {
            if (interval) clearInterval(interval);
            return 0;
          }
          return prevTime - 1;
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isOpen, data, timeRemaining]);

  const getCaseImage = () => {
    const rankData = data?.rank;
    return rankData ? ASSETS.getRankCaseImage(rankData) : ASSETS.RAKEBACK_CASE;
  };

  const getItems = () => {
    if (!data) return [];

    const responseData = data?.response?.data;
    if (responseData?.items) {
      responseData.items.forEach((item: CaseSkinInterface) => {
        item.color =
          getPriceColorKey(item.price, responseData.caseInfo.price) ||
          "LIGHT_GRAY";
      });
      const formattedItems = responseData.items.map(formatItem, false);
      return formattedItems;
    }

    const rakeCase = responseData?.rakeCase;
    if (rakeCase?.items) {
      rakeCase.items.forEach((item: CaseSkinInterface) => {
        item.color =
          getPriceColorKey(item.price, rakeCase.price) || "LIGHT_GRAY";
      });
      const formattedItems = rakeCase.items.map(formatItem);
      return formattedItems;
    }

    return [];
  };

  const formatCaseData = () => {
    if (!data) return null;

    const items = getItems();
    const responseData = data.response.data;

    const caseInfo = responseData.caseInfo;

    const rakeCase = responseData.rakeCase;

    return {
      id: caseInfo?.id || rakeCase?.id || responseData.id || 0,
      name: data.rank
        ? `${data.rank.charAt(0).toUpperCase()}${data.rank.slice(1)} Case`
        : "Rakeback Case",
      price: caseInfo?.price || rakeCase?.price || data.price || 0,
      skins: items,
      imageUrl: getCaseImage(),
      tags: caseInfo?.tags || [],
      createdAt: caseInfo?.createdAt || new Date().toISOString(),
      updatedAt: caseInfo?.updatedAt || new Date().toISOString(),
      amount: 1,
      isRankCase: !!data.rank,
      cooldownPeriod: responseData.nextRedeemTime || 0,
    };
  };

  const handleRedeem = async () => {
    if (isRedeeming) return;

    setIsRedeeming(true);

    try {
      const response = data.rank
        ? await redeemRankCaseForUser(data.response.data.caseInfo?.id)
        : await redeemRakeCaseForUser(data.response.data.poolType);

      if (response?.success && response?.data) {
        if (response.data.items && response.data.items.length > 0) {
          const winningItem = response.data.items[0];
          const formattedWinningItem = {
            id: winningItem.id,
            name: winningItem.name,
            price: winningItem.price,
            odds: winningItem.odds,
            imageUrl: winningItem.imageUrl,
            ticketStart: winningItem.ticketStart,
            ticketEnd: winningItem.ticketEnd,
            color:
              getPriceColorKey(
                winningItem.price,
                data.response.data.caseInfo.price,
              ) || "LIGHT_GRAY",
          };
          setDrops([formattedWinningItem]);
          setTimeout(() => {
            if (
              window.triggerSpinnerAnimations &&
              window.triggerSpinnerAnimations[0]
            ) {
              window.triggerSpinnerAnimations[0]();
            }
          }, 50); // Increased timeout for good measure
        } else {
          setIsRedeeming(false);
        }
      } else {
        setIsRedeeming(false);
      }
    } catch (error) {
      setIsRedeeming(false);
    }
  };

  const getCaseTitle = () => {
    if (data?.rank) {
      return data.rank.charAt(0).toUpperCase() + data.rank.slice(1) + " Case";
    }

    if (data?.response?.data?.poolType) {
      const poolType = data.response.data.poolType;
      return (
        poolType.charAt(0).toUpperCase() + poolType.slice(1) + " Rakeback Case"
      );
    }

    return "Rakeback Case";
  };
  if (!serverInfo) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeModal}
      showHeader={true}
      className={
        "size-full rounded border border-light-4 bg-dark-1 md:max-h-[850px] md:max-w-[1000px]"
      }
      title={
        data?.rank ? (
          <div className="flex items-center gap-2">
            <Image src={getCaseImage()} alt="case" width={100} height={78} />
            {getCaseTitle()}{" "}
            <span className="text-light-3">
              <Icons.InfoFilled />{" "}
            </span>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Image
              src={ASSETS.RAKEBACK_CASE}
              alt="case"
              width={100}
              height={78}
              className="mr-2"
            />
            {getCaseTitle()}
          </div>
        )
      }
    >
      <div className="relative flex size-full flex-col gap-4 ">
        <div
          className="relative rounded-lg p-[2px]"
          style={{
            background:
              "linear-gradient(to right, #E4A50C 0%, transparent 5%, transparent 95%, #E4A50C 100%)",
          }}
        >
          <div className="relative rounded-[calc(0.5rem-1px)] bg-dark-1 p-2">
            <div className="relative rounded-lg bg-dark-2 p-px">
              <div className=" relative flex h-[270px] w-full items-center overflow-hidden rounded-[calc(0.5rem-1px)] bg-[#1B1C26] p-2">
                <CaseSpinner
                  drops={drops}
                  currentCase={formatCaseData()}
                  seat={1}
                  publicSeed=""
                  serverInfo={serverInfo}
                  orientation={"horizontal"}
                  spinnerIndex={0}
                />
              </div>
            </div>
          </div>
        </div>

        {!data?.inspecting && (
          <div className="flex w-full flex-col items-center sm:relative sm:flex-row sm:justify-between">
            <div className="mb-4 w-full sm:absolute sm:left-1/2 sm:top-1/2 sm:mb-0 sm:w-auto sm:-translate-x-1/2 sm:-translate-y-1/2">
              <Button
                onClick={handleRedeem}
                className="w-full sm:w-auto"
                disabled={isRedeeming || timeRemaining > 0 || data?.keys === 0}
              >
                Open Case
              </Button>
            </div>

            <div className="mt-2 flex w-full items-center justify-between sm:mt-0">
              <div className="z-10 flex items-center gap-4">
                {data?.rank && (
                  <div className="flex items-center gap-3 rounded bg-dark-3 px-4 py-2 text-sm font-medium text-light-3">
                    <span>Keys</span>
                    <span className="flex items-center gap-1 text-yellow-1">
                      <Key className="size-4" />
                      {data?.keys !== undefined ? data.keys : 0}
                    </span>
                  </div>
                )}

                {(timeRemaining > 0 || data?.initialTimer) && (
                  <span className="flex items-center gap-1 text-sm text-light-2">
                    <Icons.Clock className="size-4" />

                    {timeRemaining > 0
                      ? timeRemaining >= 3600
                        ? `${Math.floor(timeRemaining / 3600)}h ${Math.floor((timeRemaining % 3600) / 60)}m`
                        : `${Math.floor(timeRemaining / 60)}m ${timeRemaining % 60}s`
                      : "Available"}
                  </span>
                )}
              </div>

              <div className="z-10 flex items-center gap-1 text-sm text-light-3">
                <Icons.Safety className="size-4" />
                <span className="font-semibold">Fairness</span>
              </div>
            </div>
          </div>
        )}
        <span className="z-10 flex w-full justify-start text-sm font-medium text-foreground">
          Items in this case
        </span>
        <div className="hide-scrollbar z-10 grid h-72 grid-cols-2 gap-2 overflow-auto pb-4 sm:grid-cols-3">
          {getItems()?.map((item: CaseSkinInterface, index: number) => (
            <ItemCard key={index} item={item} />
          ))}
        </div>
      </div>
    </Modal>
  );
};

export { InspectRewardCard };
