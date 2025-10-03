/* eslint-disable react/jsx-no-comment-textnodes */
import { Trans } from "@lingui/react/macro";
import Image from "next/image";
import React from "react";
import toast from "react-hot-toast";

import { LogoArea } from "./app-siderbar-logo-area";
import { LanguageSelector } from "./language-selector";
import { Button } from "./ui/button";

import Twitter from "@/icons/twitter.svg";
import Discord from "@/icons/discord.svg";
import CaseBattles from "@/icons/battles.svg";
import Spin from "@/icons/spin.svg";
import Cases from "@/icons/cases.svg";
import Mines from "@/icons/mines.svg";
import Upgrader from "@/icons/upgrader.svg";

const Providers = ["ltc", "btc", "eth", "usdt", "usdc"];

const Games = [
  {
    name: <Trans id="footer.games.battles">Case Battles</Trans>,
    href: "/case-battles",
    icon: CaseBattles,
  },
  {
    name: <Trans id="footer.games.spin">Spin</Trans>,
    href: "/spin",
    icon: Spin,
  },
  {
    name: <Trans id="footer.games.cases">Cases</Trans>,
    href: "/cases",
    icon: Cases,
  },
  {
    name: <Trans id="footer.games.mines">Mines</Trans>,
    href: "/mines",
    icon: Mines,
  },
  {
    name: <Trans id="footer.games.upgrader">Upgrader</Trans>,
    href: "/upgrader",
    icon: Upgrader,
  },
];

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
  const handleDebug = () => {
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
    <div className=" flex w-full justify-center border-t border-dark-1 bg-dark-4 py-12">
      <div className="main-padding flex size-full text-light-3">
        <div className="flex size-full flex-col justify-between gap-6 lg:flex-row lg:gap-0">
          <div className="font-sm flex w-full flex-col justify-between gap-6 lg:h-full lg:max-w-sm">
            <div className="flex flex-col gap-6">
              <div className="flex w-full">
                <LogoArea footer />
              </div>
              <div className="text-xs font-medium leading-6">
                CSGOLD{" "}
                <Trans id="footer.description.2">
                  is owned and operated by{" "}
                </Trans>
                Opuline LTD located at Kalymnou 1, 6037, Larnaca, Cyprus.
              </div>
              <div className="flex items-center justify-between gap-6 lg:justify-normal">
                {/* {Providers.map((provider) => (
                  <Image
                    key={provider}
                    src={`/assets/providers/${provider}-provider.webp`}
                    width="32"
                    height="32"
                    alt={`${provider} Provider`}
                    unoptimized
                    className="size-6"
                  />
                ))} */}
                <LanguageSelector />
              </div>
            </div>
            <div className="gap-3 flex items-center lg:justify-start">
              <Button variant="ghost" size="icon">
                <Twitter className="!size-5" />
              </Button>

              <Button variant="ghost" size="icon">
                <Discord className="!size-5" />
              </Button>
            </div>
            <div className="text-xs text-light-5 max-lg:hidden">
              <span>
                &copy;{" "}
                <span className="font-bold" onDoubleClick={handleDebug}>
                  CSGOLD.gg
                </span>{" "}
                | <Trans id="footer.description.3">All rights reserved.</Trans>
              </span>
            </div>
          </div>
          <div className="flex w-auto justify-between gap-6 lg:gap-24">
            <div className="flex md:w-[130px] lg:w-[180px] flex-col gap-8">
              <div className="font-bold text-light-4 text-xs uppercase">
                Games
              </div>
              <div className="flex flex-col gap-6 text-sm font-bold text-light-2 uppercase">
                {Games.map((game) => (
                  <div key={game.href} className="flex items-center gap-3">
                    <game.icon className="!size-4" />
                    <a
                      key={game.href}
                      href={game.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-yellow-2"
                    >
                      {game.name}
                    </a>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex md:w-[130px] lg:w-[180px] flex-col gap-8">
              <div className="font-bold text-light-4 text-xs uppercase">
                Platform
              </div>
              <div className="flex flex-col gap-6 text-sm font-bold text-light-2 uppercase">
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
            <div className="flex md:w-[130px] lg:w-[180px] flex-col gap-8">
              <div className="font-bold text-light-4 text-xs uppercase">
                <Trans id="footer.community.title">Community</Trans>
              </div>
              <div className="flex flex-col gap-6 text-sm font-bold text-light-2 uppercase">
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
