import Image from "next/image";
import React from "react";

import { ItemCard } from "@/app/rewards/components/Item-card";
import { Modal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import type { ICaseSkin, RakeCase } from "@/features/battles/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import { getPriceColor, PRICE_COLORS } from "@/utils/price-to-color";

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

  return (
    <Modal
      className="md:h-[70vh] md:w-full md:max-w-xl"
      isOpen={isOpen}
      onClose={closeModal}
      showHeader={false}
    >
      <div className="relative flex h-full flex-col">
        <div className="relative flex h-40 w-full shrink-0 items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20" />
          <div className="pointer-events-none absolute -left-8 top-0 size-[182%] bg-[url('https://cdn.csgold.bet/assets/img/rewards/rewards-background.png')] bg-cover bg-top bg-no-repeat opacity-10" />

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

        <span className="block shrink-0 pt-2 text-center text-gray-300">
          You have a chance at unboxing one of the items listed below
        </span>

        <div className="grid w-full grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-4 overflow-y-auto p-4">
          {getItems().map((item: ICaseSkin, index: number) => (
            <ItemCard
              key={index}
              imageUrl={item.imageUrl}
              name={item.name}
              price={item.price}
              odds={item.odds * 100}
              accentColor={item.color}
            />
          ))}
        </div>
      </div>
      <Button
        onClick={closeModal}
        className="absolute right-4 top-4 flex size-8 items-center justify-center rounded-full bg-zinc-900 text-white hover:bg-zinc-800"
      >
        &times;
      </Button>
    </Modal>
  );
};

export { InspectRewardCard };
