/* eslint-disable react-hooks/exhaustive-deps */
import { Trans } from "@lingui/react/macro";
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
import { RAKEBACK_IMAGES } from "@/app/rewards/components/case-display";
import { Modal } from "@/components/modal";
import { Icons } from "@/constants/icons";
import { useAppStore } from "@/features/app/store";
import type { CaseSkinInterface } from "@/features/battles/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import { getPriceColorKey } from "@/utils/price-to-color";

import { Button } from "../ui/button";

const ASSETS = {
  getRankCaseImage: (rank: string) =>
    `https://cdn.csgold.bet/assets/v2/rewards/${rank.toLowerCase()}.webp`,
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

    if (data?.isDepositCase && data?.depositCaseImage) {
      return data.depositCaseImage;
    }

    if (data?.response?.data?.caseInfo?.imageUrl) {
      return data.response.data.caseInfo.imageUrl;
    }

    if (rankData) {
      return ASSETS.getRankCaseImage(rankData);
    }

    const poolType = data?.response?.data?.poolType || "daily";
    const lowerPoolType =
      poolType.toLowerCase() as keyof typeof RAKEBACK_IMAGES;
    return RAKEBACK_IMAGES[lowerPoolType] || RAKEBACK_IMAGES.daily;
  };

  const getItems = () => {
    if (!data) return [];

    const responseData = data?.response?.data;

    if (data.isDepositCase) {
      const items = responseData?.skins || responseData?.items || [];
      const casePrice = responseData?.caseInfo?.price || 2.5;

      return items.map((item: CaseSkinInterface) => {
        const formattedItem = formatItem({
          ...item,
          color: getPriceColorKey(item.price, casePrice) || "LIGHT_GRAY",
        });
        return formattedItem;
      });
    }

    // Handle regular reward cases
    if (responseData?.skins) {
      const casePrice = responseData.caseInfo?.price || 2.5;
      return responseData.skins.map((item: CaseSkinInterface) => {
        const formattedItem = formatItem({
          ...item,
          color: getPriceColorKey(item.price, casePrice) || "LIGHT_GRAY",
        });
        return formattedItem;
      });
    }

    if (responseData?.items) {
      const casePrice = responseData.caseInfo?.price || 2.5;
      return responseData.items.map((item: CaseSkinInterface) => {
        const formattedItem = formatItem({
          ...item,
          color: getPriceColorKey(item.price, casePrice) || "LIGHT_GRAY",
        });
        return formattedItem;
      });
    }

    // Handle rake cases
    const rakeCase = responseData?.rakeCase;
    if (rakeCase?.items) {
      return rakeCase.items.map((item: CaseSkinInterface) => {
        const formattedItem = formatItem({
          ...item,
          color: getPriceColorKey(item.price, rakeCase.price) || "LIGHT_GRAY",
        });
        return formattedItem;
      });
    }

    return [];
  };

  const formatCaseData = () => {
    if (!data) return null;

    const items = getItems();
    const responseData = data.response.data;

    if (data.isDepositCase) {
      return {
        id: responseData.caseInfo?.id || Math.random(),
        name: data.depositCaseName || "Deposit Case",
        price: responseData.caseInfo?.price || 2.5,
        skins: items,
        imageUrl: getCaseImage(),
        tags: [],
        createdAt: new Date(),
        updatedAt: new Date(),
        amount: 1,
        isRankCase: false,
        cooldownPeriod: new Date(),
      };
    }

    const caseInfo = responseData.caseInfo;
    const rakeCase = responseData.rakeCase;

    let caseName = "Rakeback Case";
    if (data.rank) {
      caseName = `${data.rank.charAt(0).toUpperCase()}${data.rank.slice(1)} Case`;
    } else if (caseInfo?.name) {
      caseName = caseInfo.name;
    }

    return {
      id: caseInfo?.id || rakeCase?.id || responseData.id || Math.random(),
      name: caseName,
      price: caseInfo?.price || rakeCase?.price || data.price || 2.5,
      skins: items,
      imageUrl: getCaseImage(),
      tags: caseInfo?.tags || [],
      createdAt: caseInfo?.createdAt
        ? new Date(caseInfo.createdAt)
        : new Date(),
      updatedAt: caseInfo?.updatedAt
        ? new Date(caseInfo.updatedAt)
        : new Date(),
      amount: 1,
      isRankCase: !!data.rank,
      cooldownPeriod: responseData.nextRedeemTime
        ? new Date(responseData.nextRedeemTime)
        : new Date(),
    };
  };

  // FIXED: Handle all case types including deposit cases
  const handleRedeem = async () => {
    if (isRedeeming || timeRemaining > 0 || !data) return;

    // Check if user has keys for deposit cases
    if (data.isDepositCase && (!data.keys || data.keys === 0)) {
      return;
    }

    setIsRedeeming(true);

    let response;

    // FIXED: Deposit cases use the same endpoint as rank cases
    if (data.isDepositCase || data.rank) {
      const caseId = data.response.data.caseInfo?.id;
      if (!caseId) {
        setIsRedeeming(false);
        return;
      }

      response = await redeemRankCaseForUser(caseId);

      if (response?.success && response?.data?.items?.[0]) {
        const winningItem = response.data.items[0];
        const casePrice = data.response.data.caseInfo?.price || 2.5;
        const formattedWinningItem = {
          ...winningItem,
          color: getPriceColorKey(winningItem.price, casePrice) || "LIGHT_GRAY",
        };
        setDrops([formattedWinningItem]);
      }
    } else {
      // Handle rake cases
      response = await redeemRakeCaseForUser(data.response.data.poolType);

      if (response?.success && response?.data?.openedRakeCase?.skin) {
        const winningItem = response.data.openedRakeCase.skin;
        const formattedWinningItem = {
          ...winningItem,
          color:
            getPriceColorKey(
              winningItem.price,
              data.response.data.rakeCase?.price || 0,
            ) || "LIGHT_GRAY",
        };
        setDrops([formattedWinningItem]);
      }
    }

    setTimeout(() => {
      if (window.triggerSpinnerAnimations?.[0]) {
        window.triggerSpinnerAnimations[0]();
      }
    }, 50);

    setIsRedeeming(false);
  };

  const getCaseTitle = () => {
    if (data?.rank) {
      return data.rank.charAt(0).toUpperCase() + data.rank.slice(1) + " Case";
    }

    // FIXED: Better title handling for deposit cases
    if (data?.isDepositCase && data?.depositCaseName) {
      return data.depositCaseName;
    }

    // Check if there's a case name in the response data
    if (data?.response?.data?.caseInfo?.name) {
      return data.response.data.caseInfo.name;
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
        "size-full rounded border border-light-5 bg-dark-1 md:max-h-[850px] md:max-w-[1000px]"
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
              src={getCaseImage()}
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
                disabled={
                  isRedeeming ||
                  timeRemaining > 0 ||
                  (data?.isDepositCase && (!data?.keys || data?.keys === 0)) ||
                  (!data?.isDepositCase && !data?.rank && data?.keys === 0)
                }
              >
                <Trans id="case.contains.open">Open Case</Trans>
              </Button>
            </div>

            <div className="mt-2 flex w-full items-center justify-between sm:mt-0">
              <div className="z-10 flex items-center gap-4">
                {(data?.rank || data?.isDepositCase) && (
                  <div className="flex items-center gap-3 rounded bg-dark-3 px-4 py-2 text-sm font-medium text-light-3">
                    <span>
                      {" "}
                      <Trans id="case.contains.keys">Keys</Trans>
                    </span>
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
            </div>
          </div>
        )}
        <span className="z-10 flex w-full justify-start text-sm font-medium text-foreground">
          <Trans id="case.rewards.contains.items">Items in this case</Trans>
        </span>
        <div className="hide-scrollbar z-10 grid h-72 grid-cols-2 gap-2 overflow-auto pb-4 sm:grid-cols-3">
          {getItems()
            ?.sort(
              (a: { price: number }, b: { price: number }) => b.price - a.price,
            )
            .map((item: CaseSkinInterface, index: number) => (
              <ItemCard key={`${item.id}-${index}`} item={item} />
            ))}
        </div>
      </div>
    </Modal>
  );
};

export { InspectRewardCard };
