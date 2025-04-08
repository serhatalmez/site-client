/* eslint-disable unused-imports/no-unused-imports */
"use client";

import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { useEffect } from "react";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import { Overview } from "@/app/affiliates/components/overview";
import { Referrals } from "@/app/affiliates/components/referrals";
import { TierList, Tiers } from "@/app/affiliates/components/tiers";
import { Tabs } from "@/components/tabs";
import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import { AFFILIATE_QUERY_KEYS } from "@/features/affiliates/constants";
import { getMyAffiliate } from "@/features/affiliates/domain";
import { useAffiliatesStore } from "@/features/affiliates/store";
import { useDeviceSize } from "@/features/app/hooks/useMobile";
import { useAppStore } from "@/features/app/store";

import { TierCard } from "./tier-card";

export const AffiliatesClient: React.FC = () => {
  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));

  const { isMobile } = useDeviceSize();

  const { data: affiliate, isLoading } = useQuery({
    queryKey: [AFFILIATE_QUERY_KEYS.GET_MY_AFFILIATE],
    queryFn: getMyAffiliate,
    enabled: !!me,
  });

  useEffect(() => {
    useAffiliatesStore.setState({
      affiliate: affiliate?.data,
      loading: isLoading,
    });
  }, [affiliate]);

  return (
    <div className="main-padding relative w-full">
      <div className="mx-auto w-full">
        {me ? (
          <Tabs
            tabs={[
              {
                name: "Overview",
                icon: <Icons.Eye />,
                content: <Overview />,
              },
              {
                name: "Tiers",
                icon: <Icons.Rank />,
                content: <Tiers />,
              },
              {
                name: "Referrals",
                icon: <Icons.Users />,
                content: <Referrals />,
              },
            ]}
          />
        ) : (
          <div className="flex size-full justify-center py-4">
            <div className="main-padding flex w-full flex-col gap-5">
              <div className="relative flex w-full flex-col gap-6 rounded border border-white/5 bg-affiliates-banner p-8">
                <div className="absolute left-0 top-0 size-full overflow-hidden">
                  <div>
                    <Image
                      src="https://cdn.csgold.bet/assets/v2/affiliates/ak.svg"
                      alt="Bloodsport"
                      width={isMobile ? 212 : 309}
                      height={isMobile ? 212 : 263}
                      className="pointer-events-none absolute right-[-90px] top-2 z-50 -rotate-2 lg:-top-16 lg:right-36 lg:-rotate-6"
                    />
                  </div>
                </div>
                <div className="absolute left-0 top-0 size-full">
                  <div>
                    <Image
                      src="https://cdn.csgold.bet/assets/v2/affiliates/lore.svg"
                      alt="Lore"
                      width={isMobile ? 116 : 265}
                      height={isMobile ? 116 : 265}
                      className="pointer-events-none absolute -bottom-10 -left-12 z-50 rotate-180 lg:-right-20 lg:-top-20 lg:rotate-6"
                    />
                  </div>
                </div>
                <div className="absolute left-0 top-0 size-full overflow-hidden">
                  <div>
                    <Image
                      src={
                        isMobile
                          ? "https://cdn.csgold.bet/assets/v2/affiliates/glock_flipped.svg"
                          : "https://cdn.csgold.bet/assets/v2/affiliates/glock.svg"
                      }
                      alt="Glock"
                      width={isMobile ? 165 : 265}
                      height={isMobile ? 165 : 265}
                      className="pointer-events-none absolute -right-20 bottom-12 z-50 rotate-[-110deg] lg:right-4 lg:top-10 lg:rotate-6"
                    />
                  </div>
                </div>
                <div className="z-[51] text-xl font-semibold text-white">
                  Invite your friends and earn up to 30% on referrals!
                </div>
                <div className="z-[51] font-light text-white/50">
                  Gift your friends a 5% bonus on all their cash deposits and
                  earn with CSGOLD&apos;s Affiliate Program!
                </div>
                <Button className="w-full px-4 font-semibold md:w-fit">
                  Get Started
                </Button>
              </div>
              <div className="flex w-full flex-col gap-4">
                <div className="flex items-center gap-2 text-gold-main">
                  <div className="mt-0.5 flex size-5 items-center justify-center">
                    <Icons.GetStarted className="size-4" />
                  </div>
                  <div className="text-lg font-bold text-white">
                    Getting Started
                  </div>
                </div>
                <div className="flex h-fit items-center gap-4 max-md:grid max-md:grid-cols-2 max-sm:grid-cols-1">
                  <div className="flex size-full flex-col items-start gap-4 rounded border border-[#323849] bg-gray-secondary p-6 md:w-1/3">
                    <div className="flex items-center gap-4">
                      <div className="flex size-8 items-center justify-center rounded-full bg-affiliates-icon shadow-affiliate-icon">
                        <Icons.User className="text-gold-main" />
                      </div>
                      <div className="text-lg font-semibold text-white">
                        Create Account
                      </div>
                    </div>
                    <div className="text-sm font-light leading-relaxed text-white/50">
                      Join the Csgold community by signing up at csgold.bet
                      Access the Csgold Affiliate Dashboard and create your
                      unique referral code to start your journey.
                    </div>
                  </div>
                  <div className="flex size-full flex-col items-start gap-4 rounded border border-[#323849] bg-gray-secondary p-6 md:w-1/3">
                    <div className="flex items-center gap-4">
                      <div className="flex size-8 items-center justify-center rounded-full bg-affiliates-icon shadow-affiliate-icon">
                        <Icons.ShareCode className="text-gold-main" />
                      </div>
                      <div className="text-lg font-semibold text-white">
                        Share Your Code
                      </div>
                    </div>
                    <div className="text-sm font-light leading-relaxed text-white/50">
                      Join the Csgold community by signing up at csgold.bet
                      Access the Csgold Affiliate Dashboard and create your
                      unique referral code to start your journey.
                    </div>
                  </div>
                  <div className="flex size-full flex-col items-start gap-4 rounded border border-[#323849] bg-gray-secondary p-6 md:w-1/3">
                    <div className="flex items-center gap-4">
                      <div className="flex size-8 items-center justify-center rounded-full bg-affiliates-icon shadow-affiliate-icon">
                        <Icons.EarnCashout className="text-gold-main" />
                      </div>
                      <div className="text-lg font-semibold text-white">
                        Earn & Cashout
                      </div>
                    </div>
                    <div className="text-sm font-light leading-relaxed text-white/50">
                      Profit from each friends wager under your code. Earn up to
                      15% of bet value placed by your referrals and withdraw at
                      any time.
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex w-full flex-col gap-5">
                <div className="flex items-center gap-2 text-gold-main">
                  <div className="mt-0.5 flex size-5 items-center justify-center">
                    <Icons.AffiliateRewards />
                  </div>
                  <div className="text-lg font-bold text-white">
                    Affiliate Rewards
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-5 max-md:grid-cols-2 max-sm:grid-cols-1">
                  {TierList.map((tier, i) => (
                    <TierCard key={i} tier={tier} locked={false} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
