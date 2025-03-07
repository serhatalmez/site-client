"use client";

import { Gift } from "lucide-react";
import Image from "next/image";
import router from "next/router";
import { FaSteam } from "react-icons/fa";
import { useShallow } from "zustand/react/shallow";

import { LevelArea } from "@/components/level-area";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/features/app/store";
import { cn } from "@/lib/utils";

const WelcomeBanner = () => {
  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));

  const navigateTo = (url: string, newTab = true) => {
    window.open(url, newTab ? "_blank" : "_self")?.focus();
  };

  const renderUserSection = () => {
    if (me) {
      return (
        <>
          <Image
            src={me.avatar}
            alt={me.displayName}
            width={48}
            height={48}
            className="rounded-lg border border-white/20"
          />
          <div className="flex flex-col gap-1">
            <span className="text-sm text-gold-main">Welcome back,</span>
            <div className="flex items-center gap-2 text-balance font-bold text-white">
              <span>{me.displayName}</span>
              <LevelArea
                level={me.currentLevel.Level}
                rank={me.currentLevel.Tier}
                role={me.role}
                size="sm"
                useRank
              />
            </div>
          </div>
        </>
      );
    }

    return (
      <>
        <div className="flex flex-col gap-1">
          <span className="font-bold text-white">Sign Up / Login</span>
          <span className="text-sm text-gold-main">
            & start farming rewards
          </span>
        </div>
        <Button
          size="md"
          onClick={() =>
            navigateTo(
              `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/steam`,
              false,
            )
          }
        >
          <FaSteam className="size-4" />
          Login
        </Button>
      </>
    );
  };

  const currentTier = me?.currentLevel.Tier.toLowerCase() || "centurion";
  const nextTier = me?.nextTier.Tier.toLowerCase() || "senator";
  const xpProgress = me
    ? ((me.xp / me.nextTier.XP) * 100).toFixed(2) + "%"
    : "50%";
  const currentXP = me ? me.currentLevel.XP.toLocaleString("en") : 420;
  const nextXP = me ? me.nextTier.XP.toLocaleString("en") : 6969;

  return (
    <div className="relative flex h-32 w-full rounded border border-white/10 bg-gray-light-1 max-md:h-auto">
      {/* Glow */}
      <div className="absolute z-10 grid size-full grid-cols-3 overflow-hidden">
        <div className="ml-16 size-16 bg-white blur-3xl"></div>
        <div className="-mb-24 size-32 self-end justify-self-center bg-gold-light-1 blur-3xl max-md:hidden"></div>
        <div className="-mb-24 ml-16 size-32 self-end justify-self-center bg-deposit-green blur-3xl max-md:-mr-24 max-md:ml-auto"></div>
      </div>

      {/* Content */}
      <div className="z-20 grid h-32 w-full grid-cols-4 items-center px-8 max-md:h-auto max-md:grid-cols-1 max-md:gap-4 max-md:p-4">
        {/* User */}
        <div className="relative flex h-full items-center gap-4">
          {renderUserSection()}
        </div>

        {/* Level */}
        <div
          className={cn(
            "flex w-full  flex-col items-center gap-2 text-white col-span-2 ",
            !me && "grayscale-[100%] pointer-events-none blur-sm",
          )}
        >
          <div className="relative grid w-full grid-cols-landing-grid items-center justify-center text-center">
            <Image
              src={`https://cdn.csgold.bet/assets/v2/ICONS/${currentTier}.webp`}
              alt=""
              width={32}
              height={32}
              className="self-center justify-self-center"
            />
            <div className="flex h-2 w-full self-center justify-self-center rounded-full bg-gray-dark-1">
              <div
                className="h-full rounded-full bg-gold-main shadow-gold-glow"
                style={{ width: xpProgress }}
              ></div>
            </div>
            <Image
              src={`https://cdn.csgold.bet/assets/v2/ICONS/${nextTier}.webp`}
              alt=""
              width={32}
              height={32}
              className="self-center justify-self-center"
            />
          </div>
          <div className="grid w-full grid-cols-landing-grid items-center text-center text-sm uppercase [&_span]:self-center [&_span]:justify-self-center">
            <span>{me ? me.currentLevel.Tier : "centurion"}</span>
            <span className="font-semibold text-white/30">
              <span className="text-gold-main">{currentXP}</span> /{" "}
              <span className="text-white">{nextXP} XP</span>
            </span>
            <span>{me ? me.nextTier.Tier : "senator"}</span>
          </div>
        </div>

        {/* Rewards */}
        <div className="relative flex size-full items-center justify-end">
          <Image
            src="https://cdn.csgold.bet/assets/v2/landing/agent-ct.webp"
            alt=""
            width={256}
            height={144}
            className="absolute bottom-0 left-1/4 h-36 w-64 max-md:hidden"
            style={{
              maskImage: "linear-gradient(to bottom, black 90%, transparent)",
            }}
          />
          <Button
            variant="deposit"
            className="min-md:max-w-32 felx items-center justify-center truncate max-md:w-full"
            size="sm"
            onClick={() => router.push("/rewards")}
          >
            <Gift className="size-4 transition-all duration-300 group-data-[collapsible=icon]:ml-2" />
            <span className="w-[3.8rem] truncate transition-all duration-300 group-data-[collapsible=icon]:w-0 ">
              Rewards
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default WelcomeBanner;
