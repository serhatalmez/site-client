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
import { useAppStore } from "@/features/app/store";

export const AffiliatesClient: React.FC = () => {
  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));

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
    <div className="relative flex w-full items-center justify-center">
      <div className="main-padding w-full">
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
              <div className="mb-4 flex w-2/4 flex-col gap-4">
                <div className="text-2xl font-bold text-white">
                  Invite your friends and earn up to 30% on referrals!
                </div>
                <div className="text-white/50">
                  Gift your friends a 5% bonus on all their cash deposits and
                  earn with CSGOLD&apos;s Affiliate Program!
                </div>
                <Button className="w-fit px-4">Get Started</Button>
              </div>
              <div className="flex w-full flex-col gap-4">
                <div className="flex items-center gap-1 text-gold-main">
                  <div className="mt-0.5 flex size-5 items-center justify-center">
                    <Icons.GetStarted />
                  </div>
                  <div className="text-lg font-bold text-white">
                    Getting Started
                  </div>
                </div>
                <div className="flex items-center gap-4 max-md:grid max-md:grid-cols-2 max-sm:grid-cols-1">
                  <div className="flex w-1/3 flex-col gap-4 border border-gray-secondary bg-dark-secondary p-6 max-md:w-full">
                    <div className="text-gold-main">Step 1</div>
                    <div className="font-bold text-white">
                      Create An Account
                    </div>
                    <div className="text-white/50">
                      Signing up at csgold.bet and create your unique referral
                      code to start your journey.
                    </div>
                  </div>
                  <div className="flex w-1/3 flex-col gap-4 border border-gray-secondary bg-dark-secondary p-6 max-md:w-full">
                    <div className="text-gold-main">Step 2</div>
                    <div className="font-bold text-white">Share Your Code</div>
                    <div className="text-white/50">
                      Encourage your friends to use your unique code, unlocking
                      special bonuses for them. Easily track your progress in
                      your affiliate dashboard
                    </div>
                  </div>
                  <div className="flex w-1/3 flex-col gap-4 border border-gray-secondary bg-dark-secondary p-6 max-md:w-full">
                    <div className="text-gold-main">Step 2</div>
                    <div className="font-bold text-white">Earn & Cash Out </div>
                    <div className="text-white/50">
                      Profit from each friend&apos;s play&apos;s under your code
                      and withdraw at any time.
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex w-full flex-col gap-5">
                <div className="flex items-center gap-1 text-gold-main">
                  <div className="mt-0.5 flex size-5 items-center justify-center">
                    <Icons.AffiliateRewards />
                  </div>
                  <div className="text-lg font-bold text-white">
                    Affiliate Rewards
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-5 max-md:grid-cols-2 max-sm:grid-cols-1">
                  {TierList.map((tier, i) => (
                    <div
                      key={i}
                      className={twMerge(
                        "flex flex-col items-center justify-center gap-4 rounded-md border border-gray-secondary bg-dark-secondary px-5 py-5 text-white",
                      )}
                    >
                      <div className="flex h-3/6 w-full flex-col gap-6">
                        <div className="flex items-center gap-4">
                          <div>
                            <Image
                              src={tier.icon}
                              alt="tier"
                              width={54}
                              height={54}
                            />
                          </div>
                          <div className="flex flex-col justify-center">
                            <div className="text-lg text-white">
                              {tier.name}
                            </div>
                            <div className="text-sm text-white/50">Locked</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          <div className="flex items-center gap-0.5">
                            <Icons.Coin />
                            <div className="text-sm">{tier.wagered}</div>
                          </div>
                        </div>
                      </div>
                      <div className="flex h-4/6 w-full flex-col justify-center gap-4 py-2">
                        <div className="flex items-center gap-1 text-gold-main">
                          <Icons.Checkbox />
                          <div className="text-sm text-white">
                            {tier.commission} Commission
                          </div>
                        </div>
                        <div className="flex items-center gap-1 text-gold-main">
                          <Icons.Checkbox />
                          <div className="text-sm text-white">
                            {tier.minimumReferrals} Minimum Referrals
                          </div>
                        </div>
                      </div>
                    </div>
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
