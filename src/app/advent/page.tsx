"use client";

import Image from "next/image";
import React, { useEffect } from "react";
import toast from "react-hot-toast";
import { twMerge } from "tailwind-merge";

import {
  AdventContextProvider,
  useAdventContext,
} from "@/contexts/AdventContext";
import { useAppContext } from "@/contexts/AppContext";

import { gridAreas, InitialAdventDays } from "./constants";

interface IAdventDay {
  claimed: boolean;
}

const AdventPage = () => {
  const { isMobile } = useAppContext();
  const { redeemAdventPrize, fetchAdvent } = useAdventContext();
  // claimedDays 1 to 24, default value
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
      setClaimedDays(newClaimedDays);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="relative flex w-full items-center justify-center py-4">
      <div className="absolute left-0 top-0">
        <Image
          src="/assets/v2/advent/webp_output/top-left.webp"
          alt="Advent Item"
          width={isMobile ? 333 / 2 : 333}
          height={214}
        />
      </div>
      <div className="absolute right-0 top-0">
        <Image
          src="/assets/v2/advent/webp_output/top-right.webp"
          alt="Advent Item"
          width={isMobile ? 305 / 2 : 305}
          height={259}
        />
      </div>
      <div className="absolute bottom-0 left-0">
        <Image
          src="/assets/v2/advent/webp_output/bottom-left.webp"
          alt="Advent Item"
          width={isMobile ? 282 / 2 : 282}
          height={341}
        />
      </div>
      <div className="absolute bottom-0 right-0">
        <Image
          src="/assets/v2/advent/webp_output/bottom-right.webp"
          alt="Advent Item"
          width={isMobile ? 218 / 2 : 218}
          height={273}
        />
      </div>
      <div className="absolute left-1/2 top-0 -translate-x-1/2">
        <Image
          src="/assets/v2/advent/webp_output/top-center.webp"
          alt="Advent Item"
          width={isMobile ? 548 / 2 : 548}
          height={156}
        />
      </div>
      <div className="main-padding flex h-[calc(100vh-95px)] w-full items-center justify-center text-white">
        <div className="z-10 flex h-3/4 w-[98%] flex-col gap-4 rounded-md border border-gray-b bg-dark-secondary p-4 lg:mt-12 lg:w-[45%]">
          <div className="flex h-fit w-full items-center justify-center text-2xl font-bold tracking-widest text-advent-title">
            ADVENT CALENDAR
          </div>
          <div className="grid size-full grid-cols-5 grid-rows-6 gap-2">
            {gridAreas.map((area: string, index: number) => (
              <div
                key={index}
                className={twMerge(
                  "grid-item relative flex cursor-pointer items-center justify-center overflow-hidden rounded-md bg-black transition-shadow duration-300 ease-in-out hover:shadow-lg",
                  claimedDays[index].claimed &&
                    "pointer-events-none opacity-30",
                )}
                style={{ gridArea: area }}
                onClick={() => {
                  const todaysDay = new Date().getDate();
                  if (index + 1 === todaysDay) {
                    redeemAdventPrize();
                  } else {
                    toast.error("You can only open today's date");
                  }
                }}
              >
                <div className="absolute right-0 top-0 bg-advent-text-gradient bg-clip-text px-2 py-1 text-sm font-semibold tracking-widest text-transparent">
                  {index + 1}
                </div>
                {index !== 24 ? (
                  <>
                    <div className="absolute size-full">
                      <Image
                        src="/assets/v2/advent/calendar/bg-effect.svg"
                        alt="Advent Item"
                        width={100}
                        height={100}
                      />
                    </div>
                    <div className="absolute -bottom-6 left-1/2 h-8 w-16 -translate-x-1/2 bg-gold-main/20 blur-md"></div>
                    <Image
                      src={`/assets/v2/advent/calendar/webp_output/${index + 1}.webp`}
                      alt="Advent Item"
                      width={35}
                      height={30}
                    />
                  </>
                ) : (
                  <>
                    <div className="absolute flex size-full items-center px-2 py-1">
                      <div className="flex size-fit flex-col items-center justify-center px-6">
                        <span className="bg-advent-last-day-text-gradient bg-clip-text text-3xl tracking-widest text-transparent">
                          Merry
                        </span>
                        <span className="bg-advent-last-day-text-gradient bg-clip-text text-3xl tracking-widest text-transparent">
                          Christmas!
                        </span>
                      </div>
                    </div>
                    <div className="absolute size-full">
                      <Image
                        src="/assets/v2/advent/calendar/webp_output/last-day.webp"
                        alt="Advent Item"
                        width={311}
                        height={180}
                      />
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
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
