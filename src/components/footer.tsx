/* eslint-disable react/jsx-no-comment-textnodes */
import { Trans } from "@lingui/react/macro";
import Image from "next/image";
import React from "react";
import toast from "react-hot-toast";

import { LogoArea } from "./app-siderbar-logo-area";
import { LanguageSelector } from "./language-selector";

const Providers = ["ltc", "btc", "eth", "usdt", "usdc"];

const Links = [
  {
    name: <Trans id="footer.links.affiliate">Affiliates</Trans>,
    href: "/affiliates",
  },
  { name: <Trans id="footer.links.rewards">Rewards</Trans>, href: "/rewards" },
  {
    name: <Trans id="footer.links.provablyFair">Provably Fair</Trans>,
    href: "/provably-fair",
  },
  { name: <Trans id="footer.links.tos">TOS</Trans>, href: "/tos" },
  { name: <Trans id="footer.links.faq">FAQ</Trans>, href: "/faq" },
];

const Community = [
  { name: "X (Twitter)", href: "https://x.com/csgoldbet" },
  { name: "Bluesky", href: "https://bsky.app/profile/csgold.bsky.social" },
  { name: "Discord", href: "https://discord.gg/Q654UnUqU7" },
];

function Footer() {
  const handleLogoClick = () => {
    "use client";

    const mode = localStorage.getItem("debug");

    if (mode === "true") {
      toast.success("Debug mode disabled");
      localStorage.setItem("debug", "false");
    } else {
      toast.success("Debug mode enabled");
      localStorage.setItem("debug", "true");
    }
  };

  return (
    <div className="relative flex w-full justify-center border-t  border-dark-1 bg-dark-4 py-12 lg:min-h-80">
      <div className="main-padding flex size-full text-foreground">
        <div className="flex size-full flex-col-reverse justify-between gap-6 lg:flex-row lg:gap-0">
          <div className="font-sm flex w-full flex-col justify-between gap-6 lg:h-full lg:w-[600px]">
            <div className="flex flex-col gap-4">
              <div className="flex w-full">
                <LogoArea footer />
              </div>
              <div className="text-sm">
                <Trans id="footer.description.1">
                  The Most Innovative And Rewarding Online Skins Platform
                </Trans>
              </div>
              <div className="text-sm">
                CSGOLD{" "}
                <Trans id="footer.description.2">
                  is owned and operated by{" "}
                </Trans>
                Opuline LTD located at Kalymnou 1, 6037, Larnaca, Cyprus.
              </div>
              <div className="flex items-center justify-between gap-6 lg:justify-normal">
                {Providers.map((provider) => (
                  <Image
                    key={provider}
                    src={`/assets/providers/${provider}-provider.webp`}
                    width="32"
                    height="32"
                    alt={`${provider} Provider`}
                    unoptimized
                    className="size-6"
                  />
                ))}
                <LanguageSelector />
              </div>
            </div>
            <div className="text-sm text-foreground">
              <span>
                &copy; 2025{" "}
                <span className="font-bold" onDoubleClick={handleLogoClick}>
                  CSGOLD
                </span>{" "}
                | <Trans id="footer.description.3">All rights reserved.</Trans>
              </span>
            </div>
          </div>
          <div className="flex w-auto justify-between lg:gap-24">
            <div className="flex w-[120px] flex-col gap-2">
              <div className="font-medium text-white">Links</div>
              <div className="flex flex-col gap-1 text-sm text-foreground">
                {Links.map((link, index) => (
                  <a
                    key={index}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-yellow-2"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>
            <div className="flex w-[120px] flex-col gap-2">
              <div className="font-medium text-white">
                <Trans id="footer.community.title">Community</Trans>
              </div>
              <div className="flex flex-col gap-1 text-sm text-foreground">
                {Community.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-yellow-2"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
