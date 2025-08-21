import { Trans } from "@lingui/react/macro";
import React, { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils"; // Make sure this import is correct for your project

import { Button } from "./ui/button";

const CSGoldDescAlt = () => {
  const [expanded, setExpanded] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const [contentHeight, setContentHeight] = useState(0);

  useEffect(() => {
    if (contentRef.current) {
      setContentHeight(contentRef.current.scrollHeight);
    }
  }, []);

  return (
    <div className="relative bg-sidebar">
      <div
        ref={contentRef}
        className={cn(
          "container mx-auto overflow-hidden  ease-in-out",
          expanded ? "max-h-fit" : "max-h-[200px]",
        )}
      >
        <div className="grid grid-cols-2 gap-6 p-6">
          <div>
            <p className="mb-4 text-xl font-bold text-light-1">
              CSGOLD | Experience CS2 Cases, Compete for Skins, Upgrade &
              Collect Rewards
            </p>
            <p className="mb-4 text-base text-light-2">
              CSGOLD is the premier destination for CS2 enthusiasts, offering
              top-tier unboxing experiences and valuable skin rewards.
            </p>
            {/* <p className="mb-4 text-base font-bold text-light-1">
              Gamemodes Overview
            </p> */}

            <div className="space-y-3">
              <div className="space-y-2">
                <p className="text-base font-bold text-light-1">
                  Discover Our CS2 Cases
                </p>
                <p className="text-sm text-light-2">
                  Explore our extensive collection of expertly crafted cases,
                  enjoy our smooth unboxing interface, and unlock up to 4 cases
                  simultaneously for chances at the rarest CS2 skins available.
                </p>
              </div>

              <div className="space-y-2">
                <p className="text-base font-bold text-light-1">
                  Compete in CS2 Case Battles:
                </p>
                <p className="text-sm text-light-2">
                  Join our thrilling Case Battles where players compete in
                  high-stakes showdowns with various formats including 1v1,
                  3-way, 4-way, 2v2, and 3v3 matches where winners claim the
                  entire prize pool.
                </p>
              </div>

              <div className="space-y-2">
                <p className="text-base font-bold text-light-1">
                  Earn Exclusive Rewards:
                </p>
                <p className="text-sm text-light-2">
                  Benefit from CSGOLD&apos;s generous Rewards Program with
                  features like instant rakeback on activities, weekly bonuses,
                  special rewards for leveling up, monthly incentives, and
                  limited-edition redeemable items.
                </p>
              </div>
            </div>
          </div>
          <div>
            <div>
              <p className="mb-2 text-base font-bold text-light-1">
                Rewards System
              </p>
              <p className="text-sm text-light-2">
                At CSGold, we believe in rewarding our users for their loyalty
                and engagement. Our rewards program is structured around ranks
                based on XP, or experience points, with each rank offering
                exclusive perks.
              </p>
              <p className="mt-4 text-sm text-light-2">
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
              <p className="mb-2 text-base font-bold text-light-1">Payments</p>
              <p className="text-sm text-light-2">
                CSGold supports a wide range of payment methods for your
                convenience, including credit cards, cryptocurrencies, and skin
                deposits.
              </p>
            </div>

            <div className="mt-6">
              <p className="mb-2 text-base font-bold text-light-1">
                Customer Support
              </p>
              <p className="text-sm text-light-2">
                Our dedicated customer support team is available 24/7 to assist
                you with any questions or issues you may have. Reach out via
                live chat or email for prompt and professional assistance.
              </p>
            </div>

            <div className="mt-6">
              <p className="mb-2 text-base font-bold text-light-1">Fairness</p>
              <p className="text-sm text-light-2">
                We take fairness seriously at CSGold, implementing measures like
                provably fair algorithms and transparent odds to ensure a level
                playing field for all users.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div
        className={cn(
          "bottom-0 left-0 w-full",
          expanded ? "relative pb-6" : "absolute z-10 pb-3",
        )}
      >
        {!expanded && (
          <div className="absolute bottom-0 left-0 h-60 w-full bg-fade-to-background" />
        )}

        <div className="relative z-10 flex justify-center px-6">
          <Button onClick={() => setExpanded(!expanded)} variant={"ghost"}>
            {expanded ? (
              <Trans id="info_more.alt.show_less">Show Less</Trans>
            ) : (
              <Trans id="info_more.alt.show_more">Show More</Trans>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CSGoldDescAlt;
