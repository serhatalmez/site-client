import React, { useState } from "react";

import Spinner from "@/app/battles/[id]/components/spinner";
import ItemCard from "@/app/battles/components/item-card";
import { Modal } from "@/components/modal";
import { useRewardContext } from "@/contexts/RewardsContext/RewardsContext";
import type { ICase, ICaseSkin, RakeCase } from "@/features/battles/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import { getPriceColorKey } from "@/utils/price-to-color";

import { Button } from "../ui/button";

const ASSETS = {
  RAKEBACK_CASE: "https://cdn.csgold.bet/assets/v2/rewards/rakecase.png",
  getRankCaseImage: (rank: string) =>
    `https://cdn.csgold.bet/assets/v2/rewards/${rank.toLowerCase()}.png`,
};

const formatRakeItem = (item: RakeCase["items"][0]): ICaseSkin => {
  const ticketStart = Number(item.ticketStart);
  const ticketEnd = Number(item.ticketEnd);

  return {
    id: Number(item.id),
    ticketStart,
    ticketEnd,
    price: Number(item.price),
    name: String(item.name),
    imageUrl: item.imageUrl,
    odds: parseFloat(((ticketEnd - ticketStart) / 100000).toFixed(2)),
    rarity: "rare",
    color: item.color,
  };
};

const InspectRewardCard = () => {
  const { closeModal, isOpen, data } = useModal(EModalType.INSPECT_REWARD_CASE);
  const { redeemRakeCaseForUser, redeemRankCaseForUser } = useRewardContext();

  const [drops, setDrops] = useState<ICaseSkin[]>([]);
  const [isRedeeming, setIsRedeeming] = useState(false);

  if (!data?.response?.data) return null;
  const timeRemaining = Math.max(
    0,
    Math.floor((data.response.data.timer - Date.now()) / 1000),
  );
  const getCaseImage = () => {
    const rankData = data?.rank;
    return rankData ? ASSETS.getRankCaseImage(rankData) : ASSETS.RAKEBACK_CASE;
  };

  const getItems = () => {
    const responseData = data.response.data;

    if (responseData.items) {
      responseData.items.forEach((item: { color: string; price: number }) => {
        item.color =
          getPriceColorKey(item.price, responseData.items) || "LIGHT_GRAY";
      });
      return responseData.items.map(formatRakeItem);
    }

    const rakeCase = responseData.rakeCase;
    if (rakeCase?.items) {
      rakeCase.items.forEach((item: { color: string; price: number }) => {
        item.color =
          getPriceColorKey(item.price, rakeCase.items) || "LIGHT_GRAY";
      });
      return rakeCase.items.map(formatRakeItem);
    }
    return [];
  };

  const formatCaseData = (): ICase => {
    const items = getItems();
    return {
      id: data.response.data.id || 0,
      name: data.rank || "Rakeback Case",
      price: data.price,
      skins: items,
      imageUrl: getCaseImage(),
      tags: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const formatWinningItem = (item: any): ICaseSkin => {
    const ticketStart = Number(item.ticketStart);
    const ticketEnd = Number(item.ticketEnd);

    return {
      id: Number(item.id),
      ticketStart,
      ticketEnd,
      price: Number(item.price),
      name: String(item.name).toUpperCase(),
      imageUrl: item.imageUrl,
      odds: parseFloat(((ticketEnd - ticketStart) / 100000).toFixed(2)),
      rarity: "rare",
      color: item.color || "LIGHT_GRAY",
    };
  };

  const handleRedeem = async () => {
    if (isRedeeming) return;

    try {
      setIsRedeeming(true);
      setDrops([]);

      const response = data.rank
        ? await redeemRankCaseForUser(data.response.data.caseInfo?.id)
        : await redeemRakeCaseForUser();

      if (response?.data) {
        if (response.data.items) {
          setDrops([formatWinningItem(response.data.items[0])]);
        } else {
          setDrops([formatWinningItem(response.data.redeemedAmount.skin)]);
        }
      }
    } catch (error) {
    } finally {
      setIsRedeeming(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeModal}
      showHeader={false}
      className={"size-full md:max-h-[850px] md:max-w-[1000px]"}
    >
      <div className="relative flex size-full flex-col gap-4 ">
        <div className="flex w-full rounded bg-dark-secondary p-2 shadow-dark-secondary-box">
          <Spinner
            type="SOLO"
            caseData={formatCaseData()}
            isVertical={false}
            drops={drops}
          />
        </div>
        {!data.inspecting && (
          <Button disabled={timeRemaining > 0} onClick={() => handleRedeem()}>
            {timeRemaining > 0
              ? `${Math.floor(timeRemaining / 3600)}h ${Math.floor((timeRemaining % 3600) / 60)}m ${timeRemaining % 60}s`
              : data.rank
                ? "Redeem"
                : "Redeem"}
          </Button>
        )}
        <span className="z-10 block shrink-0 text-center text-foreground text-sm mt-4">
          You have a chance at unboxing one of the items listed below
        </span>
        <div className="z-10 grid grid-cols-2 gap-2 px-2 sm:grid-cols-3 overflow-auto h-96 hide-scrollbar">
          {getItems().map((item: ICaseSkin, index: number) => (
            <ItemCard key={index} item={item} color={item.color} />
          ))}
        </div>
      </div>
    </Modal>
  );
};

export { InspectRewardCard };
