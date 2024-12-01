/* eslint-disable unused-imports/no-unused-imports */
"use client";

import Image from "next/image";
import { twMerge } from "tailwind-merge";

import { Overview } from "@/app/affiliates/components/Overview";
import { Referrals } from "@/app/affiliates/components/Referrals";
import { TierList, Tiers } from "@/app/affiliates/components/Tiers";
import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import {
  AffiliatesContextProvider,
  useAffiliatesContext,
} from "@/contexts/AffiliatesContext";
import { useAppContext } from "@/contexts/AppContext";
const AffiliatesPage = () => {
  const { me } = useAppContext();
  const { selectedTab, setSelectedTab } = useAffiliatesContext();

  return (
    <div className="relative flex w-full items-center justify-center py-8">
      <div className="main-padding w-full">
        {me ? (
          <div className="relative flex w-full flex-col gap-4">
            <div className="relative flex w-full gap-2 rounded-md border border-gray-secondary bg-gray-main p-1 text-white lg:w-fit">
              <Button
                className="w-full gap-1.5 lg:w-32"
                onClick={() => setSelectedTab("overview")}
                variant={selectedTab === "overview" ? "default" : "ghost"}
                size={"sm"}
              >
                <Icons.Eye />
                Overview
              </Button>
              <Button
                className="w-full gap-1.5 lg:w-32"
                onClick={() => setSelectedTab("tiers")}
                variant={selectedTab === "tiers" ? "default" : "ghost"}
                size={"sm"}
              >
                <Icons.Rank />
                Tiers
              </Button>
              <Button
                className="w-full gap-1.5 lg:w-32"
                onClick={() => setSelectedTab("referrals")}
                variant={selectedTab === "referrals" ? "default" : "ghost"}
                size={"sm"}
              >
                <Icons.Users />
                Referrals
              </Button>
            </div>
            <div className="w-full">
              {selectedTab === "overview" && <Overview />}
              {selectedTab === "tiers" && <Tiers />}
              {selectedTab === "referrals" && <Referrals />}
            </div>
          </div>
        ) : (
          <div className="flex size-full justify-center py-4">
            <div className="main-padding flex w-full flex-col gap-5">
              <div className="mb-4 flex w-2/4 flex-col gap-4">
                <div className="text-2xl font-bold text-white">
                  Earn Up To 15% On Friend Referrals!
                </div>
                <div className="text-white/50">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec
                  sit amet feugiat eros, quis luctus orci. Aliquam erat
                  volutpat. Ut vitae.
                </div>
                <Button className="w-fit px-4">Get Started</Button>
              </div>
              <div className="flex w-full flex-col gap-4">
                <div className="flex items-center gap-1 text-primary">
                  <div className="mt-0.5 flex size-5 items-center justify-center">
                    <Icons.GetStarted />
                  </div>
                  <div className="text-lg font-bold text-white">
                    Getting Started
                  </div>
                </div>
                <div className="flex items-center gap-4 max-md:grid max-md:grid-cols-2 max-sm:grid-cols-1">
                  <div className="flex w-1/3 flex-col gap-4 border border-gray-17 bg-gray-main p-6 max-md:w-full">
                    <div className="text-primary">Step 1</div>
                    <div className="font-bold text-white">
                      Create An Account
                    </div>
                    <div className="text-white/50">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      Donec arcu urna, consectetur sit amet nibh et, auctor
                      ultrices nunc. Phasellus quis nibh magna
                    </div>
                  </div>
                  <div className="flex w-1/3 flex-col gap-4 border border-gray-17 bg-gray-main p-6 max-md:w-full">
                    <div className="text-primary">Step 2</div>
                    <div className="font-bold text-white">Share Your Code</div>
                    <div className="text-white/50">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      Donec arcu urna, consectetur sit amet nibh et, auctor
                      ultrices nunc. Phasellus quis nibh magna
                    </div>
                  </div>
                  <div className="flex w-1/3 flex-col gap-4 border border-gray-17 bg-gray-main p-6 max-md:w-full">
                    <div className="text-primary">Step 2</div>
                    <div className="font-bold text-white">Earn & Cash Out </div>
                    <div className="text-white/50">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      Donec arcu urna, consectetur sit amet nibh et, auctor
                      ultrices nunc. Phasellus quis nibh magna
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex w-full flex-col gap-5">
                <div className="flex items-center gap-1 text-primary">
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
                        "flex flex-col items-center justify-center gap-4 rounded-md border border-gray-17 bg-gray-main px-5 py-5 text-white",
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
                          <div className="text-sm">Wagered:</div>
                          <div className="flex items-center gap-0.5">
                            <Icons.Coin />
                            <div className="text-sm">{tier.wagered}</div>
                          </div>
                        </div>
                      </div>
                      <div className="flex h-4/6 w-full flex-col justify-center gap-4 py-2">
                        <div className="flex items-center gap-1 text-primary">
                          <Icons.Checkbox />
                          <div className="text-sm text-white">
                            {tier.commission} Commission
                          </div>
                        </div>
                        <div className="flex items-center gap-1 text-primary">
                          <Icons.Checkbox />
                          <div className="text-sm text-white">
                            {tier.minimumReferrals} Minimum Referrals
                          </div>
                        </div>
                        <div className="flex items-center gap-1 text-primary">
                          <Icons.Checkbox />
                          <div className="text-sm text-white">
                            {tier.minimumActiveReferrals} Minimum Active
                            Referrals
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

const AffiliatesPageWrapper = () => {
  return (
    <AffiliatesContextProvider>
      <AffiliatesPage />
    </AffiliatesContextProvider>
  );
};

export default AffiliatesPageWrapper;
