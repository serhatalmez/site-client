"use client";

import { Trans } from "@lingui/react/macro";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useShallow } from "zustand/react/shallow";

import { LevelArea } from "@/components/level-area";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import Rewards from "@/icons/rewards.svg";
import { cn } from "@/lib/utils";
const WelcomeBanner = () => {
  const router = useRouter();

  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));
  const ssoModal = useModal(EModalType.SSO_MODAL);

  const renderUserSection = () => {
    if (me) {
      return (
        <>
          <Image
            src={me.avatar}
            alt={me.username}
            width={48}
            height={48}
            unoptimized
            className="rounded-lg border border-white/20"
          />
          <div className="flex flex-col gap-1">
            <span className="text-sm text-yellow-2">
              <Trans id="landing.user.section.tittle.1">Welcome back,</Trans>
            </span>
            <div className="flex items-center gap-2 text-balance font-bold text-white">
              <span>{me.username}</span>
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
      <div className="flex w-full items-center gap-3 max-md:justify-between">
        <div className="flex flex-col gap-1">
          <span className="font-bold text-white">
            <Trans id="landing.auth.options">Sign Up / Login</Trans>
          </span>
          <span className="text-sm text-yellow-2">
            <Trans id="landing.auth.start"> & start farming rewards</Trans>
          </span>
        </div>
        <Button size="md" onClick={() => ssoModal.openModal()}>
          <Trans id="landing.auth.login">Login</Trans>
        </Button>
      </div>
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
      <div className="z-20 grid h-32 w-full grid-cols-4 items-center px-8 max-md:h-auto max-md:grid-cols-1 max-md:gap-4 max-md:p-4 ">
        {/* User */}
        <div className="relative flex h-full items-center gap-4 pb-2 sm:pb-0">
          {renderUserSection()}
        </div>
        {/* Level */}
        <div
          className={cn(
            "flex w-full  flex-col items-center gap-2 text-white md:col-span-2 ",
            !me && "grayscale-[100%] pointer-events-none blur-sm",
          )}
        >
          <div className="relative grid w-full grid-cols-landing-grid items-center justify-center text-center">
            <Image
              src={`/assets/${currentTier}.webp`}
              alt=""
              width={30}
              height={35}
              unoptimized
              draggable={false}
              className="h-9 w-8 place-self-center"
            />
            <div className="flex h-2 w-full place-self-center rounded-full bg-gray-dark-1">
              <div
                className="h-full rounded-full bg-yellow-2 shadow-gold-glow"
                style={{ width: xpProgress }}
              ></div>
            </div>
            <Image
              src={`/assets/${nextTier}.webp`}
              alt=""
              width={30}
              height={35}
              unoptimized
              draggable={false}
              className="h-9 w-8 place-self-center"
            />
          </div>
          <div className="grid w-full grid-cols-landing-grid items-center text-center text-sm uppercase [&_span]:place-self-center">
            <span className="font-medium">
              {me ? me.currentLevel.Tier : "centurion"}
            </span>
            <span className="font-semibold text-white/30">
              <span className="text-yellow-2">{currentXP}</span> /{" "}
              <span className="text-white">{nextXP} XP</span>
            </span>
            <span className="font-medium">
              {me ? me.nextTier.Tier : "senator"}
            </span>
          </div>
        </div>

        {/* Rewards */}
        <div className="relative flex size-full items-center justify-end pt-2 sm:pt-0">
          <Image
            src="/assets/agent-ct.webp"
            alt=""
            width={44}
            height={36}
            unoptimized
            className="absolute bottom-0 left-0 h-36 w-44 max-md:hidden "
            draggable={false}
            style={{
              maskImage: "linear-gradient(to bottom, black 90%, transparent)",
            }}
          />
          <Button
            variant="green"
            className="min-md:max-w-32 flex items-center justify-center truncate max-md:w-full"
            size="sm"
            onClick={() => router.push("/rewards")}
          >
            <Rewards />
            <span className="w-[3.8rem] truncate transition-all duration-300 group-data-[collapsible=icon]:w-0 ">
              <Trans id="landing.rewards">Rewards</Trans>
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default WelcomeBanner;
