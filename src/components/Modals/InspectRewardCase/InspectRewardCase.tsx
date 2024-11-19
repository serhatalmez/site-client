import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { EModalType } from "@/contexts/ModalContext/constants";
import { useModalContext } from "@/contexts/ModalContext/ModalContext";
import { Modal } from "@/components/Modal/Modal";
import { ICaseSkin, RakeCase } from "@/features/battles/types";
import ItemCard from "@/app/battles/components/ItemCard/ItemCard";

const ASSETS = {
  RAKEBACK_CASE:
    "https://s3.us-east-1.amazonaws.com/cdn.csgold.bet/assets/img/rewards/rakeback-case.png",
  CASE_IMAGE:
    "https://s3.us-east-1.amazonaws.com/cdn.csgold.bet/assets/img/rewards/case-image.png",
  getRankCaseImage: (rank: string) =>
    `https://s3.us-east-1.amazonaws.com/cdn.csgold.bet/assets/img/rewards/${rank.toLowerCase()}-case.png`,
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
    imageUrl: `https://s3.us-east-1.amazonaws.com/cdn.csgold.bet/assets/img/rewards/COINS/${item.id}.webp`,
    odds: parseFloat(((ticketEnd - ticketStart) / 100000).toFixed(2)),
    rarity: "rare",
  };
};

const InspectRewardCard = () => {
  const { openedModals, toggleModal, data } = useModalContext();

  const getCaseImage = () => {
    const rankData = data[EModalType.INSPECT_REWARD_CASE]?.rank;
    return rankData ? ASSETS.getRankCaseImage(rankData) : ASSETS.RAKEBACK_CASE;
  };

  const getItems = () => {
    const modalData = data[EModalType.INSPECT_REWARD_CASE];
    if (!modalData?.response?.data) return [];

    // Handle rank case
    if (modalData.rank && modalData.response.data.items) {
      return modalData.response.data.items;
    }

    // Handle rake case - cast to RakeCase to access items
    const rakeCase = modalData.response.data.rakeCase as RakeCase;
    if (rakeCase?.items) {
      return rakeCase.items.map(formatRakeItem);
    }

    return [];
  };

  return (
    <Modal
      className="md:animate-popup fixed left-1/2 top-1/2 z-50 w-full max-w-[1028px] -translate-x-1/2 -translate-y-1/2 transform"
      isOpen={openedModals.INSPECT_REWARD_CASE === true}
      onClose={() => toggleModal(EModalType.INSPECT_REWARD_CASE, "close")}
      showHeader={false}
    >
      <div className="rewards-container">
        <div className="relative flex h-60 w-full items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20" />
          <div className="pointer-events-none absolute -left-8 top-0 h-[182%] w-[182%] bg-[url('https://cdn.csgold.bet/assets/img/rewards/rewards-background.png')] bg-cover bg-top bg-no-repeat opacity-10" />

          <div className="z-20 flex flex-col items-center justify-center space-y-4">
            <h2 className="text-2xl text-yellow-400">
              {data[EModalType.INSPECT_REWARD_CASE]?.rank
                ? data[EModalType.INSPECT_REWARD_CASE].rank.toUpperCase()
                : "RAKEBACK CASE"}
            </h2>
            <Image
              src={getCaseImage()}
              alt="Rakeback Case"
              width={200}
              height={150}
            />
          </div>
        </div>

        <span className="drops-info block pt-4 text-center text-gray-300">
          You have a chance at unboxing one of the items listed below
        </span>

        <div className="drops-holder grid w-full grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-4 p-4">
          {getItems().map((item: ICaseSkin, index: number) => (
            <ItemCard key={`${item?.id}-${index}`} item={item} />
          ))}
        </div>
      </div>
      <Button
        onClick={() => toggleModal(EModalType.OPEN_REWARD_CASE, "close")}
        className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-zinc-900 text-white"
      >
        &times;
      </Button>
    </Modal>
  );
};

export { InspectRewardCard };
