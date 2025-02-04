/* eslint-disable unused-imports/no-unused-imports */
"use client";

import Image from "next/image";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import { Overview } from "@/app/affiliates/components/overview";
import { Referrals } from "@/app/affiliates/components/referrals";
import { TierList, Tiers } from "@/app/affiliates/components/tiers";
import { Tabs } from "@/components/tabs";
import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import { useAppStore } from "@/features/app/store";
import { AFFILIATE_QUERY_KEYS } from "@/features/affiliates/constants";
import { useEffect } from "react";
import { useAffiliatesStore } from "@/features/affiliates/store";
import { getMyAffiliate } from "@/features/affiliates/domain";
import { useQuery } from "@tanstack/react-query";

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
    <div className="relative flex items-center justify-center w-full">
      <div className="w-full main-padding">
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
          <div className="flex justify-center py-4 size-full">
            <div className="flex flex-col w-full gap-5 main-padding">
              <div className="flex flex-col w-2/4 gap-4 mb-4">
                <div className="text-2xl font-bold text-white">
                  Invite your friends and earn up to 30% on referrals!
                </div>
                <div className="text-white/50">
                  Gift your friends a 5% bonus on all their cash deposits and
                  earn with CSGOLD&apos;s Affiliate Program!
                </div>
                <Button className="px-4 w-fit">Get Started</Button>
              </div>
              <div className="flex flex-col w-full gap-4">
                <div className="flex items-center gap-1 text-gold-main">
                  <div className="mt-0.5 flex size-5 items-center justify-center">
                    <Icons.GetStarted />
                  </div>
                  <div className="text-lg font-bold text-white">
                    Getting Started
                  </div>
                </div>
                <div className="flex items-center gap-4 max-md:grid max-md:grid-cols-2 max-sm:grid-cols-1">
                  <div className="flex flex-col w-1/3 gap-4 p-6 border border-gray-secondary bg-dark-secondary max-md:w-full">
                    <div className="text-gold-main">Step 1</div>
                    <div className="font-bold text-white">
                      Create An Account
                    </div>
                    <div className="text-white/50">
                      Signing up at csgold.bet and create your unique referral
                      code to start your journey.
                    </div>
                  </div>
                  <div className="flex flex-col w-1/3 gap-4 p-6 border border-gray-secondary bg-dark-secondary max-md:w-full">
                    <div className="text-gold-main">Step 2</div>
                    <div className="font-bold text-white">Share Your Code</div>
                    <div className="text-white/50">
                      Encourage your friends to use your unique code, unlocking
                      special bonuses for them. Easily track your progress in
                      your affiliate dashboard
                    </div>
                  </div>
                  <div className="flex flex-col w-1/3 gap-4 p-6 border border-gray-secondary bg-dark-secondary max-md:w-full">
                    <div className="text-gold-main">Step 2</div>
                    <div className="font-bold text-white">Earn & Cash Out </div>
                    <div className="text-white/50">
                      Profit from each friend&apos;s play&apos;s under your code
                      and withdraw at any time.
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col w-full gap-5">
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
                      <div className="flex flex-col w-full gap-6 h-3/6">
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
                      <div className="flex flex-col justify-center w-full gap-4 py-2 h-4/6">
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
