import Image from "next/image";
import React from "react";

import { TierList } from "@/app/affiliates/components/tiers";
import { Button } from "@/components/ui/button";
import AffiliateRewards from "@/icons/affiliate_rewards.svg";
import EarnCashout from "@/icons/earn_cashout.svg";
import GetStarted from "@/icons/get_started.svg";
import ShareCode from "@/icons/share_code.svg";
import User from "@/icons/user.svg";

import { TierCard } from "./tier-card";

function SignedoutWelcome() {
  return (
    <div className="flex size-full justify-center py-4">
      <div className="main-padding flex w-full flex-col gap-5">
        <div className="relative flex w-full flex-col gap-6 rounded border border-white/5 bg-affiliates-banner p-8">
          <div className="absolute left-0 top-0 size-full overflow-hidden">
            <div>
              <Image
                src="https://cdn.csgold.bet/assets/v2/affiliates/ak.svg"
                alt="Bloodsport"
                width={309}
                height={263}
                className="pointer-events-none absolute right-[-90px] top-[-25px] z-50 size-52 -rotate-2 sm:top-[-70px] sm:size-56 md:top-[-70px] md:h-[60] md:w-64 lg:-top-16 lg:right-36 lg:h-72 lg:w-80 lg:-rotate-6"
              />
            </div>
          </div>
          <div className="absolute left-0 top-0 size-full">
            <div>
              <Image
                src="https://cdn.csgold.bet/assets/v2/affiliates/lore.svg"
                alt="Lore"
                width={265}
                height={265}
                className={`pointer-events-none absolute -bottom-10 left-[-40px] z-50 size-28 rotate-180 
                  sm:size-32 
                  md:bottom-[-54px] md:left-[-60px] md:size-40 
                  lg:bottom-[-64px] lg:left-[-80px] lg:size-48
                  xl:bottom-[-74px] xl:left-[-130px] xl:size-64`}
              />
            </div>
          </div>
          <div className="absolute left-0 top-0 size-full overflow-hidden">
            <div>
              <div
                className="pointer-events-none absolute bottom-2 
                right-[-60px] z-50 size-40 rotate-[-110deg] bg-[url('https://cdn.csgold.bet/assets/v2/affiliates/glock_flipped.svg')] bg-contain 
                bg-no-repeat sm:size-44  md:-right-10 md:bottom-[-50px] md:size-52 
                lg:right-4 lg:top-10 lg:size-64 
                lg:rotate-6 lg:bg-[url('https://cdn.csgold.bet/assets/v2/affiliates/glock.svg')]"
              />
            </div>
          </div>
          <div className="z-[51] text-xl font-semibold text-white">
            Invite your friends and earn up to 30% on referrals!
          </div>
          <div className="z-[51] font-light text-white/50">
            Gift your friends a 5% bonus on all their cash deposits and earn
            with CSGOLD&apos;s Affiliate Program!
          </div>
          <Button className="w-full px-4 font-semibold md:w-fit">
            Get Started
          </Button>
        </div>
        <div className="flex w-full flex-col gap-4">
          <div className="flex items-center gap-2 text-yellow-2">
            <div className="mt-0.5 flex size-5 items-center justify-center">
              <GetStarted className="size-4" />
            </div>
            <div className="text-lg font-bold text-white">Getting Started</div>
          </div>
          <div className="flex h-fit items-center gap-4 max-md:grid max-md:grid-cols-2 max-sm:grid-cols-1">
            <div className="flex size-full flex-col items-start gap-4 rounded border border-[#323849] bg-gray-secondary p-6 md:w-1/3">
              <div className="flex items-center gap-4">
                <div className="flex size-8 items-center justify-center rounded-full bg-affiliates-icon shadow-affiliate-icon">
                  <User className="text-yellow-2" />
                </div>
                <div className="text-lg font-semibold text-white">
                  Create Account
                </div>
              </div>
              <div className="text-sm font-light leading-relaxed text-white/50">
                Join the Csgold community by signing up at csgold.bet Access the
                Csgold Affiliate Dashboard and create your unique referral code
                to start your journey.
              </div>
            </div>
            <div className="flex size-full flex-col items-start gap-4 rounded border border-[#323849] bg-gray-secondary p-6 md:w-1/3">
              <div className="flex items-center gap-4">
                <div className="flex size-8 items-center justify-center rounded-full bg-affiliates-icon shadow-affiliate-icon">
                  <ShareCode className="text-yellow-2" />
                </div>
                <div className="text-lg font-semibold text-white">
                  Share Your Code
                </div>
              </div>
              <div className="text-sm font-light leading-relaxed text-white/50">
                Join the Csgold community by signing up at csgold.bet Access the
                Csgold Affiliate Dashboard and create your unique referral code
                to start your journey.
              </div>
            </div>
            <div className="flex size-full flex-col items-start gap-4 rounded border border-[#323849] bg-gray-secondary p-6 md:w-1/3">
              <div className="flex items-center gap-4">
                <div className="flex size-8 items-center justify-center rounded-full bg-affiliates-icon shadow-affiliate-icon">
                  <EarnCashout className="text-yellow-2" />
                </div>
                <div className="text-lg font-semibold text-white">
                  Earn & Cashout
                </div>
              </div>
              <div className="text-sm font-light leading-relaxed text-white/50">
                Profit from each friends wager under your code. Earn up to 15%
                of bet value placed by your referrals and withdraw at any time.
              </div>
            </div>
          </div>
        </div>
        <div className="flex w-full flex-col gap-5">
          <div className="flex items-center gap-2 text-yellow-2">
            <div className="mt-0.5 flex size-5 items-center justify-center">
              <AffiliateRewards />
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
  );
}

export default SignedoutWelcome;
