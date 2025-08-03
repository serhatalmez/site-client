import { Trans } from "@lingui/react/macro";
import React, { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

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
              <Trans id="infoMore.title.1">
                CSGold: Your Ultimate Skin Gaming Platform
              </Trans>
            </p>
            <p className="mb-4 text-base font-bold text-light-1">
              <Trans id="infoMore.title.2">Gamemodes Overview</Trans>
            </p>

            <div className="space-y-3">
              <div className="space-y-2">
                <p className="text-sm font-bold text-light-2">Spin</p>
                <p className="text-sm text-light-3">
                  <Trans id="infoMore.gameMode.spin">
                    A luck-based game. Play on outcomes like Black, Gold, White,
                    and Inferno! Come see if fortune favors you.
                  </Trans>
                </p>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-bold text-light-2">Cases</p>
                <p className="text-sm text-light-3">
                  <Trans id="infoMore.gameMode.cases">
                    Open virtual cases to receive exclusive CS:GO skins. Each
                    case holds the potential for rare and valuable items, making
                    every opening a thrill.
                  </Trans>
                </p>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-bold text-light-2">Battles</p>
                <p className="text-sm text-light-3">
                  <Trans id="infoMore.gameMode.battles">
                    Engage in competitive case battles where 2-4 players
                    compete, and the winner takes all the items. It&apos;s a
                    high-stakes PvP mode that adds an extra layer of excitement.
                  </Trans>
                </p>
              </div>

              <div className="space-y-2">
                <p className="text-base font-bold text-light-1">
                  <Trans id="infoMore.title.3">Affiliate Program</Trans>
                </p>
                <p className="text-sm text-light-3">
                  <Trans id="infoMore.description.1">
                    Want to earn while you play? Our affiliate program lets you
                    do just that! By referring friends to CSGold, you can earn
                    commissions based on their activity. They will also receive
                    three cases for free after their first deposit,
                  </Trans>
                </p>
                <p className="mt-3 text-sm text-light-3">
                  <Trans id="infoMore.description.2">
                    Sign up at csgold.bet to create your unique referral code
                    and track your progress through the affiliate dashboard.
                    You&apos;ll earn commissions starting at 5% as a Rookie with
                    no unlock threshold, increasing to 10% as a High Roller
                    after reaching 2,000, 15% as an Ace at 15,000, 20% as a Pit
                    Boss at 50,000, 25% as a Jackpot at 250,000, and up to 30%
                    as a Legend of Luck at 1 million. Each tier requires a
                    minimum of 10 referrals.
                  </Trans>
                </p>
              </div>
            </div>
          </div>
          <div>
            <div>
              <p className="mb-2 text-base font-bold text-light-1">
                <Trans id="infoMore.title.4">Rewards System</Trans>
              </p>
              <p className="text-sm text-light-3">
                <Trans id="infoMore.description.3">
                  At CSGold, we believe in rewarding our users for their loyalty
                  and engagement. Our rewards program is structured around ranks
                  based on XP, or experience points, with each rank offering
                  exclusive perks.
                </Trans>
              </p>
              <p className="mt-4 text-sm text-light-3">
                <Trans id="infoMore.description.4">
                  As a new user, you start at the Gladiator rank with 0 XP,
                  gaining access to an exclusive Gladiator Case and 15% rakeback
                  case right away. As you earn more XP, you&apos;ll climb to
                  ranks like Archer, Centurion and Senator all offering their
                  own exclusive cases and 15% rakeback. Reach Amethyst for
                  additional perks like a 24/7 VIP host, tailored bonuses, and a
                  custom lossback percentage, alongside an exclusive Amethyst
                  Case. At the top, the Emperor rank includes an exclusive
                  Emperor Case, 20% rakeback, and all the VIP benefits.{" "}
                </Trans>
              </p>
            </div>

            <div className="mt-6">
              <p className="mb-2 text-base font-bold text-light-1">Payments</p>
              <p className="text-sm text-light-3">
                <Trans id="infoMore.description.5">
                  CSGold supports a wide range of payment methods for your
                  convenience, including credit cards, cryptocurrencies, and
                  skin deposits.
                </Trans>
              </p>
            </div>

            <div className="mt-6">
              <p className="mb-2 text-base font-bold text-light-1">
                <Trans id="infoMore.title.5">Customer Support</Trans>
              </p>
              <p className="text-sm text-light-3">
                <Trans id="infoMore.description.6">
                  Our dedicated customer support team is available 24/7 to
                  assist you with any questions or issues you may have. Reach
                  out via live chat or email for prompt and professional
                  assistance.
                </Trans>
              </p>
            </div>

            <div className="mt-6">
              <p className="mb-3 text-base font-bold text-light-1">Fairness</p>
              <p className="text-sm text-light-3">
                <Trans id="infoMore.description.7">
                  We take fairness seriously at CSGold, implementing measures
                  like provably fair algorithms and transparent odds to ensure a
                  level playing field for all users.
                </Trans>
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
              <Trans id="info_more.show_less">Show Less</Trans>
            ) : (
              <Trans id="info_more.show_more">Show More</Trans>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CSGoldDesc;
