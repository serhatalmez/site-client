/* eslint-disable react/jsx-no-comment-textnodes */
import Image from "next/image";
import React from "react";

const Providers = ["ltc", "btc", "eth", "usdt", "usdc"];

function Footer() {
  return (
    <div className="relative flex min-h-80 justify-center bg-dark-0a py-12">
      <div className="main-padding flex size-full text-secondary-100">
        <div className="flex size-full flex-col-reverse justify-between gap-6 lg:flex-row lg:gap-0">
          <div className="font-sm flex h-56 w-full flex-col justify-between gap-6 lg:h-full lg:w-[600px]">
            <div className="flex flex-col gap-4">
              <Image
                src="/assets/logo-full.svg"
                alt="logo-full"
                width={155}
                height={35}
              />
              <div className="text-sm">
                The Most Innovative And Rewarding Online Skins Platform
              </div>
              <div className="text-sm">
                CSGOLD.bet is owned and operated by Opuline LTD located at
                Kalymnou 1, 6037, Larnaca, Cyprus.
              </div>
              <div className="flex items-center justify-between gap-6 lg:justify-normal">
                {Providers.map((provider) => (
                  <Image
                    key={provider}
                    src={`https://cdn.csgold.bet/assets/v2/cashier/providers/${provider}-provider.png`}
                    width="32"
                    height="32"
                    alt={`${provider} Provider`}
                    className="h-10 w-9 lg:h-8 lg:w-7"
                  />
                ))}
              </div>
            </div>
            <div className="flex items-center gap-1 text-sm text-secondary-100">
              <span className="text-lg text-gold-main">&copy;</span>
              <span>2025 CSGold. All rights reserved.</span>
            </div>
          </div>
          <div className="flex w-auto justify-between lg:gap-24">
            <div className="flex h-[170px] w-[120px] flex-col gap-2 lg:h-[150px]">
              <div className="font-medium text-white">Links</div>
              <div className="flex flex-col gap-1 text-sm text-secondary-300">
                <a href="/affiliates">Affiliates</a>
                <a href="/rewards">Rewards</a>
                <a href="/provably-fair">Provably Fair</a>
                <a href="/tos">TOS</a>
                <a href="/faq">FAQ</a>
              </div>
            </div>
            <div className="flex h-[170px] w-[120px] flex-col gap-2 lg:h-[150px]">
              <div className="font-medium text-white">Community</div>
              <div className="flex flex-col gap-1 text-sm text-secondary-300">
                <a href="https://x.com/csgoldbet">X (Twitter)</a>
                <a href="https://bsky.app/profile/csgold.bsky.social">
                  Bluesky
                </a>
                <a href="https://discord.com/invite/csgoldbet">Discord</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
