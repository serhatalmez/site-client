import React, { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils"; // Make sure this import is correct for your project

import { Button } from "./ui/button";

const CSGoldDesc = () => {
  const [expanded, setExpanded] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const [contentHeight, setContentHeight] = useState(0);

  useEffect(() => {
    if (contentRef.current) {
      setContentHeight(contentRef.current.scrollHeight);
    }
  }, []);

  return (
    <div className="relative bg-gray-light">
      <div
        ref={contentRef}
        className={cn(
          "container mx-auto overflow-hidden  ease-in-out",
          expanded ? "max-h-fit" : "max-h-[200px]",
        )}
      >
        <div className="grid grid-cols-2 gap-6 p-6">
          {/* Left Column */}
          <div>
            <p className="mb-4 text-xl font-bold text-white-b">
              CSGold: Your Ultimate Skin Gaming Platform
            </p>
            <p className="mb-4 text-base font-bold text-white-b">
              Gamemodes Overview
            </p>

            <div className="space-y-3">
              <div>
                <p className="text-sm font-bold text-foreground">Spin</p>
                <p className="text-sm text-foreground">
                  A luck-based game similar to roulette or slots. Bet on
                  outcomes like Black, Gold, White, Inferno and spin to see if
                  fortune favors you.
                </p>
              </div>

              <div>
                <p className="text-sm font-bold text-foreground">Plinko</p>
                <p className="text-sm text-foreground">
                  Drop a ball from the top and watch it bounce through a series
                  of pins to land in a slot, determining your winnings.
                  It&apos;s a classic game of chance with exciting rewards.
                </p>
              </div>

              <div>
                <p className="text-sm font-bold text-foreground">Cases</p>
                <p className="text-sm text-foreground">
                  Open virtual cases to receive exclusive CS:GO skins. Each case
                  holds the potential for rare and valuable items, making every
                  opening a thrill.
                </p>
              </div>

              <div>
                <p className="text-sm font-bold text-foreground">Battles</p>
                <p className="text-sm text-foreground">
                  Engage in competitive case battles where 2-4 players compete,
                  and the winner takes all the items. It&apos;s a high-stakes
                  PvP mode that adds an extra layer of excitement.
                </p>
              </div>

              <div>
                <p className="text-sm font-bold text-foreground">Coinflip</p>
                <p className="text-sm text-foreground">
                  A simple yet addictive game where you bet on the outcome of a
                  coin toss—heads or tails. It&apos;s quick, easy, and perfect
                  for those who enjoy straightforward betting.
                </p>
              </div>

              <div>
                <p className="text-base font-bold text-white-b">
                  Affiliate Program
                </p>
                <p className="text-sm text-foreground">
                  Want to earn while you play? Our affiliate program lets you do
                  just that! By referring friends to CSGold, you can earn
                  commissions based on their activity.
                </p>
                <p className="mt-3 text-sm text-foreground">
                  Sign up at csgold.bet to create your unique referral code and
                  track your progress through the affiliate dashboard.
                  You&apos;ll earn commissions starting at 5% as a Rookie with
                  no unlock threshold, increasing to 10% as a High Roller after
                  reaching 2,000, 15% as an Ace at 15,000, 20% as a Pit Boss at
                  50,000, 25% as a Jackpot at 250,000, and up to 30% as a Legend
                  of Luck at 1 million. Each tier requires a minimum of 10
                  referrals.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div>
            <div>
              <p className="mb-3 text-base font-bold text-white-b">
                Rewards System
              </p>
              <p className="text-sm text-foreground">
                At CSGold, we believe in rewarding our users for their loyalty
                and engagement. Our rewards program is structured around ranks
                based on XP, or experience points, with each rank offering
                exclusive perks.
              </p>
              <p className="mt-4 text-sm text-foreground">
                As a new user, you start at the Gladiator rank with 0 XP,
                gaining access to an exclusive Gladiator Case and 15% rakeback
                case right away. As you earn more XP, you&apos;ll climb to ranks
                like Archer, Centurion and Senator all offering their own
                exclusive cases and 15% rakeback. Reach Amethyst for additional
                perks like a 24/7 VIP host, tailored bonuses, and a custom
                lossback percentage, alongside an exclusive Amethyst Case. At
                the top, the Emperor rank includes an exclusive Emperor Case,
                20% rakeback, and all the VIP benefits.
              </p>
            </div>

            <div className="mt-6">
              <p className="mb-3 text-base font-bold text-white-b">Payments</p>
              <p className="text-sm text-foreground">
                CSGold supports a wide range of payment methods for your
                convenience, including credit cards, cryptocurrencies, and skin
                deposits.
              </p>
            </div>

            <div className="mt-6">
              <p className="mb-3 text-base font-bold text-white-b">
                Customer Support
              </p>
              <p className="text-sm text-foreground">
                Our dedicated customer support team is available 24/7 to assist
                you with any questions or issues you may have. Reach out via
                live chat or email for prompt and professional assistance.
              </p>
            </div>

            <div className="mt-6">
              <p className="mb-3 text-base font-bold text-white-b">Fairness</p>
              <p className="text-sm text-foreground">
                We take fairness seriously at CSGold, implementing measures like
                provably fair algorithms and transparent odds to ensure a level
                playing field for all users.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="relative">
        {!expanded && (
          <div className="absolute bottom-0 left-0 h-60 w-full bg-fade-to-background" />
        )}

        <div className="relative z-10 flex justify-center px-6 pb-6">
          <Button onClick={() => setExpanded(!expanded)} variant="dark">
            {expanded ? "Show Less" : "Show More"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CSGoldDesc;
