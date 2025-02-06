import Image from "next/image";
import React from "react";

import ItemCard from "@/app/battles/components/item-card";
import { Modal } from "@/components/modal";
import { Icons } from "@/constants/icons";
import { useRewardContext } from "@/contexts/RewardsContext/RewardsContext";
import type { ICase, ICaseSkin, RakeCase } from "@/features/battles/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import { getPriceColor, PRICE_COLORS } from "@/utils/price-to-color";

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
    name: String(item.name).toUpperCase(),
    imageUrl: item.imageUrl,
    odds: parseFloat(((ticketEnd - ticketStart) / 100000).toFixed(2)),
    rarity: "rare",
    color: item.color,
  };
};

const InspectRewardCard = () => {
  const { closeModal, isOpen, data } = useModal(EModalType.INSPECT_REWARD_CASE);
  const { redeemRakeCaseForUser, redeemRankCaseForUser } = useRewardContext();
  if (!data?.response?.data) return null;
  const getCaseImage = () => {
    const rankData = data?.rank;
    return rankData ? ASSETS.getRankCaseImage(rankData) : ASSETS.RAKEBACK_CASE;
  };

  const getItems = () => {
    const responseData = data.response.data;

    if (data.rank && responseData.items) {
      const items = responseData.items;
      items.forEach((item: ICaseSkin) => {
        if (item && item.price !== null) {
          item.color =
            getPriceColor(item.price, items) || PRICE_COLORS.LIGHT_GRAY;
        }
      });
      return items.filter((item: { id: null }) => item && item.id !== null);
    }

    const rakeCase = responseData.rakeCase;
    if (rakeCase?.items) {
      rakeCase.items.forEach((item: { color: string; price: number }) => {
        item.color = getPriceColor(item.price, rakeCase.items) || "LIGHT_GRAY";
      });
      return rakeCase.items.map(formatRakeItem);
    }
    return [];
  };

  // Format case data for the spinner ?????????????????????????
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

  const handleRedeem = () => {
    /*SOMETHING LIKE THIS DOGU
     if (data.rank) {
      redeemRankCaseForUser(data.response.data.id).then(
        (drops: ICaseSkin[]) => {
          data.response.data.items = drops;
        },
      );
    } else {
      redeemRakeCaseForUser().then((drops: ICaseSkin[]) => {
        data.response.data.rakeCase.items = drops;
      });
    } */
    return;
  };

  return (
    <Modal isOpen={isOpen} onClose={closeModal} showHeader={false}>
      <div className="relative flex min-w-fit flex-col">
        <div className="absolute inset-0 grid auto-rows-[2.5rem] grid-cols-[repeat(auto-fill,2.5rem)] gap-2">
          <div className="absolute inset-0 z-0 bg-gradient-to-t from-gray-main to-transparent" />
          {[...Array(200)].map((_, i) => (
            <Icons.CsgoldVector key={i} className="size-10 text-gray-700" />
          ))}
          <div className="absolute inset-0 bg-gradient-to-b from-gray-main to-transparent" />
        </div>
        <div className="relative z-10 flex shrink-0 items-center justify-center">
          <div className="z-20 flex flex-col items-center justify-center space-y-4">
            <h2 className="text-2xl font-bold text-white">
              {data?.rank
                ? data.rank.charAt(0).toUpperCase() + data.rank.slice(1)
                : "Rakeback Case"}
            </h2>
            <Image
              src={getCaseImage()}
              alt="Case"
              width={160}
              height={120}
              priority
            />
          </div>
        </div>

        {/* <Spinner type="SOLO" caseData={formatCaseData()} isVertical={false} /> */}
        {!data.inspecting && (
          <Button size={"sm"} onClick={() => handleRedeem()}>
            {data.rank ? "Redeem Rank Case" : "Redeem Rake Case"}
          </Button>
        )}
        <span className="z-10 block shrink-0 pt-2 text-center text-gray-300">
          You have a chance at unboxing one of the items listed below
        </span>
        <div className="z-10 grid grid-cols-1 gap-4 p-4 sm:grid-cols-2">
          {getItems().map((item: ICaseSkin, index: number) => (
            <ItemCard key={index} item={item} />
          ))}
        </div>
      </div>
    </Modal>
  );
};

export { InspectRewardCard };
