"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import toast, { CheckmarkIcon, ErrorIcon } from "react-hot-toast";
import { twMerge } from "tailwind-merge";

import {
  AdventContextProvider,
  useAdventContext,
} from "@/contexts/AdventContext";
import { useAppContext } from "@/contexts/AppContext";

import { gridAreas, InitialAdventDays } from "./constants";
import { Cross1Icon, Cross2Icon, CrossCircledIcon } from "@radix-ui/react-icons";
import { APIResponse } from "@/types/api";
import { FetchAdventResponse } from "@/contexts/AdventContext/types";
import { Modal } from "@/components/Modal";
import { commafy } from "@/utils/commafy";
import { Icons } from "@/constants/icons";
import { format } from "path";

interface IAdventDay {
  claimed: boolean;
}


interface StickerPeelProps {
  index: number;
  claimedDays: IAdventDay[];
  handleRedeemAdventPrize: () => void;
  area: string;
}

const StickerPeel: React.FC<StickerPeelProps> = ({ index, claimedDays, area, handleRedeemAdventPrize }) => {

  const checkIfPastDate = (index: number) => {
    const todaysDay = new Date().getDate();
    return (index + 1 < todaysDay) && !claimedDays[index].claimed;
  }
  
  return (
    <div
      key={index}
      className={twMerge(
      "grid-item [&_img]:ase-in-out relative flex cursor-pointer items-center justify-center overflow-hidden rounded-md bg-black transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-lg [&_img]:transition-all [&_img]:duration-500",
      (claimedDays[index].claimed || checkIfPastDate(index)) &&
        "pointer-events-none ",
      )}
      style={{ gridArea: area }}
      onClick={() => {
      const todaysDay = new Date().getDate();
      if (index + 1 === todaysDay) {
        handleRedeemAdventPrize()
      } else {
        toast.error("You can only open today's date");
      }
      }}
    >
    <div className="absolute top-0 right-0 px-2 py-1 text-sm font-semibold tracking-widest text-transparent bg-advent-text-gradient bg-clip-text">
      <div className="relative flex items-center justify-center w-full h-full">
        {index + 1}
        {
          claimedDays[index].claimed && (
            <span className="absolute scale-75 brightness-75">
              <CheckmarkIcon />
            </span>
          )
        }
        {
          checkIfPastDate(index) && (
            <span className="absolute scale-75 brightness-75">
              <ErrorIcon />
            </span>
          )
        }

      </div>
    </div>
    <span className="absolute z-10 text-4xl font-semibold text-transparent bg-advent-text-gradient bg-clip-text">
      {(claimedDays[index].claimed || checkIfPastDate(index)) && index + 1}
    </span>
    {index !== 24 ? (
      <div className={twMerge("flex items-center justify-center", (claimedDays[index].claimed || checkIfPastDate(index)) && "opacity-50 ")}>
        <div className="absolute size-full ">
          <Image
            src="/assets/v2/advent/calendar/bg-effect.svg"
            alt="Advent Item"
            className={twMerge( (claimedDays[index].claimed || checkIfPastDate(index)) && "blur-[1px]")}
            width={100}
            height={100}
          />
        </div>
        <div className="absolute w-16 h-8 -translate-x-1/2 -bottom-6 left-1/2 bg-gold-main/20 blur-md"></div>
        <Image
          src={`/assets/v2/advent/calendar/${index + 1}.svg`}
          alt="Advent Item"
          className={twMerge( (claimedDays[index].claimed || checkIfPastDate(index)) && "blur-[1px] opacity-45", "absolute")}
          width={35}
          height={30}
        />
      </div>
    ) : (
      <>
        <div className="absolute flex items-center px-2 py-1 size-full ">
          <div className="flex flex-col items-center justify-center px-6 size-fit">
            <span className="text-3xl tracking-widest text-transparent bg-advent-last-day-text-gradient bg-clip-text">
              Merry
            </span>
            <span className="text-3xl tracking-widest text-transparent bg-advent-last-day-text-gradient bg-clip-text">
              Christmas!
            </span>
          </div>
        </div>
        <div className="absolute size-full">
          <Image
            src="/assets/v2/advent/calendar/last-day.svg"
            alt="Advent Item"
            width={311}
            height={180}
          />
        </div>
      </>
    )}
  </div>
  )
}

const AdventPage = () => {
  const { isMobile } = useAppContext();
  const { redeemAdventPrize, fetchAdvent } = useAdventContext();
  const [claimedResponse , setClaimedResponse] = useState<FetchAdventResponse>()
  const [isModal, setIsMobile] = useState(false);
  // claimedDays 1 to 24, default value

  const handleRedeemAdventPrize = async () => {
    const res = await redeemAdventPrize();
    setClaimedResponse(res);
    setIsMobile(true);
    toast.success("You have successfully claimed your prize!");
    const newClaimedDays = [...claimedDays];
    const dayIndex = new Date().getUTCDate();
    newClaimedDays[dayIndex - 1] = {
      claimed: true,
    };
    setClaimedDays(newClaimedDays);
  }

  const [claimedDays, setClaimedDays] =
    React.useState<IAdventDay[]>(InitialAdventDays);

  useEffect(() => {
    fetchAdvent().then((data) => {
      const newClaimedDays = [...claimedDays];
      data.forEach((day) => {
        const dayIndex = new Date(day.createdAt).getUTCDate();
        newClaimedDays[dayIndex - 1] = {
          claimed: true,
        };
      });

      console.log(data)
      setClaimedDays(newClaimedDays);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  
  const formatWinnings = () => {
    switch (claimedResponse?.prizeType) {
      case "COINS":
        return (
          <span className="flex items-center gap-2 text-lg font-semibold">
            <Icons.Coin /> {commafy(claimedResponse?.prizeAmount)}
          </span>
        );
      case "DEPOSIT_BONUS":
        return "x" + commafy(claimedResponse?.prizeAmount) + " Deposit Bonus";
      case "SNOWBALLS":
        return (
          <span className="flex items-center gap-2 text-lg font-semibold">
            <Image 
              src="/assets/v2/xmas/snowball.webp"
              alt="Snowball"
              width={22}
              height={22}
            />  
            {claimedResponse?.prizeAmount + " Snowballs"}
          </span>
        );
      default:
        return "NO TYPE";
    }
  }

  const formatImg = () => {
    switch (claimedResponse?.prizeType) {
      case "COINS":
        return "gold_stacks";
      case "DEPOSIT_BONUS":
        return "gold_stacks";
      case "SNOWBALLS":
        return "snowballs";
      default:
        return "NONE";
    }
  }

  return (
    <div className="relative flex items-center justify-center w-full py-4">
      <div className="absolute top-0 left-0">
        <Image
          src="/assets/v2/advent/top-left.svg"
          alt="Advent Item"
          width={isMobile ? 333 / 2 : 333}
          height={214}
        />
      </div>
      <div className="absolute top-0 right-0">
        <Image
          src="/assets/v2/advent/top-right.svg"
          alt="Advent Item"
          width={isMobile ? 305 / 2 : 305}
          height={259}
        />
      </div>
      <div className="absolute bottom-0 left-0">
        <Image
          src="/assets/v2/advent/bottom-left.svg"
          alt="Advent Item"
          width={isMobile ? 282 / 2 : 282}
          height={341}
        />
      </div>
      <div className="absolute bottom-0 right-0">
        <Image
          src="/assets/v2/advent/bottom-right.svg"
          alt="Advent Item"
          width={isMobile ? 218 / 2 : 218}
          height={273}
        />
      </div>
      <div className="absolute top-0 -translate-x-1/2 left-1/2">
        <Image
          src="/assets/v2/advent/top-center.svg"
          alt="Advent Item"
          width={isMobile ? 548 / 2 : 548}
          height={156}
        />
      </div>
      <div className="main-padding flex h-[calc(100vh-95px)] w-full items-center justify-center text-white">
        <div className="z-10 flex h-3/4 w-[98%] flex-col gap-4 rounded-md border border-gray-b bg-dark-secondary p-4 lg:mt-12 lg:w-[45%] overflow-hidden">
          <div className="flex items-center justify-center w-full text-2xl font-bold tracking-widest h-fit text-advent-title">
            ADVENT CALENDAR
          </div>
          <div className="grid grid-cols-5 grid-rows-6 gap-2 size-full">
            {gridAreas.map((area: string, index: number) => (
              <StickerPeel
                index={index}
                area={area}
                claimedDays={claimedDays}
                handleRedeemAdventPrize={handleRedeemAdventPrize}
              />
            ))}
          </div>
        </div>
      </div>
      <Modal
        isOpen={isModal}
        onClose={() => {setIsMobile(false)}}
        className="md:max-w-[480px] overflow-hidden"
        disableXButton
      >
        <div className="flex flex-col items-center justify-center w-full h-56 gap-1 p-4 rounded-md">

            {
              formatImg() !== "NONE" && (
                <Image 
                  src={`/assets/v2/rewards/${formatImg()}.webp`}
                  alt="Snowball"
                  width={96}
                  height={96}
                />
              )
            } 
            {
              formatImg() === "gold_stacks" && (
                <div className="absolute -right-1 -bottom-16">
                  <Icons.Coin className="-mr-12 rotate-45 size-52 -right-12 opacity-20" />
                  <Icons.Coin className="absolute -translate-y-1/2 right-2 top-1/2 size-12 opacity-80" />
                  <Icons.Coin className="absolute -translate-y-1/2 right-16 top-16 size-10 opacity-60 blur-sm" />
                  <Icons.Coin className="absolute -translate-y-1/2 right-28 top-14 size-8 opacity-30 blur-sm" />
                </div>
              )
            }
            <div className="flex flex-col items-center justify-center gap-1">
              <div className="text-3xl font-semibold text-primary">
                Congrats! You Won
              </div>
              <div>
                {formatWinnings()}
              </div>
            </div>
        </div>
      </Modal>
    </div>
  );
};

const ProfilePageWrapper = () => {
  return (
    <AdventContextProvider>
      <AdventPage />
    </AdventContextProvider>
  );
};

export default ProfilePageWrapper;
