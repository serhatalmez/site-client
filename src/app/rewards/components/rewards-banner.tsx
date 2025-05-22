import Image from "next/image";
import React from "react";

import { LevelArea } from "@/components/level-area";
import { Icons } from "@/constants/icons";
import type { LevelInfo } from "@/types/level";

interface RewardsBannerProps {
  username: string;
  currentLevelInfo: LevelInfo;
  nextLevelInfo: LevelInfo;
  currentXP?: number;
  targetXP?: number;
  userAvatarUrl: string;
}

const RewardsBanner = ({
  username,
  currentLevelInfo,
  nextLevelInfo,
  currentXP = 12456,
  targetXP = 25000,
  userAvatarUrl,
}: RewardsBannerProps) => {
  const progressPercentage = Math.min(
    Math.round((currentXP / targetXP) * 100),
    100,
  );

  return (
    <div className="relative mx-auto flex h-[238px] w-full max-w-[1269px] items-center justify-center overflow-hidden bg-rewards-banner py-8">
      <div className="z-10 flex flex-col items-center">
        <div className="mb-6  flex items-center gap-2">
          <span className=" text-xs text-light-2">Welcome back,</span>
          <div className="size-6">
            <Image
              src={userAvatarUrl}
              alt="Avatar"
              width={24}
              height={24}
              className="size-full rounded "
            />
          </div>
          <span className=" text-xs font-bold text-light-2">{username}</span>
        </div>
        <div className="mb-6 flex items-center gap-2">
          <div className="size-6 text-yellow-2">
            <Icons.GiftFilled className="size-full" />
          </div>
          <h1 className="text-3xl font-bold text-white">Rewards</h1>
        </div>
        <div className="flex flex-col">
          {/* Top row with images and progress bar */}
          <div className=" flex items-center justify-between">
            {/* Current Rank Image */}
            <LevelArea
              level={currentLevelInfo.Level}
              rank={currentLevelInfo.Tier}
              useRank
              size={"default"}
            />

            {/* Progress Bar */}
            <div className="mx-4 flex h-2 w-48 rounded-lg bg-light-5 text-base">
              <div
                className="h-2 rounded-lg bg-yellow-2 shadow-gold-glow"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>

            {/* Next Rank Image */}
            <LevelArea
              level={nextLevelInfo.Level}
              rank={nextLevelInfo.Tier}
              useRank
              size={"default"}
            />
          </div>

          {/* Add spacing between rows */}
          <div className="h-3"></div>

          {/* Bottom row with text labels */}
          <div className="flex justify-center">
            {/* XP Text */}
            <div className="flex">
              <span className="text-xs font-semibold uppercase text-gold-light-1">
                {Math.round(currentXP).toLocaleString()} /&nbsp;
              </span>
              <span className="text-xs font-bold uppercase text-light-2">
                {Math.round(targetXP).toLocaleString()} XP
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="">
        <div className="absolute left-10 top-0">
          <div className="relative">
            <div className="absolute -top-6 left-20 size-16 bg-purple-1 opacity-30 blur-xl"></div>
            <div className="absolute left-20 top-2">
              <Image
                src="/assets/rewards/grid.webp"
                alt="Grid"
                width={120}
                height={100}
                className="opacity-20"
              />
            </div>
            <div className="relative left-16">
              <Image
                src="/assets/rewards/glock_fade.webp"
                alt="Weapon Skin"
                width={150}
                height={255}
              />
            </div>
          </div>
        </div>

        <div className="absolute right-10 top-0">
          <div className="relative">
            <div className="absolute  left-20 size-20 bg-red-1 opacity-20 blur-xl"></div>
            <div className="absolute ">
              <Image
                src="/assets/rewards/grid.webp"
                alt="Grid"
                width={180}
                height={150}
                className="opacity-20"
              />
            </div>
            <div className="relative">
              <Image
                src="/assets/rewards/karambit.webp"
                alt="Weapon Skin"
                width={300}
                height={400}
                className="z-10 opacity-70"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="">
        <div className="absolute left-32 top-1/3">
          <div className="size-8 opacity-30">
            <Icons.Coin className="size-full blur-sm" />
          </div>
        </div>

        <div className="absolute bottom-0 left-48">
          <div className="size-10 opacity-30">
            <Icons.Coin className="size-full" />
          </div>
        </div>

        <div className="absolute right-96 top-5">
          <div className="size-8 opacity-30">
            <Icons.Coin className="size-full" />
          </div>
        </div>

        <div className="absolute  top-1">
          <div className="size-6 opacity-20">
            <Icons.Coin className="size-full blur-sm" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RewardsBanner;
