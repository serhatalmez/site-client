/* eslint-disable react/jsx-no-comment-textnodes */
import Image from "next/image";
import React from "react";

function Footer() {
  return (
    <div className="relative mt-16 flex min-h-72 w-full items-center justify-center bg-gradient-to-b from-[#0A0A0A] to-[#080808] px-16 py-4">
      <div className="flex h-auto min-h-24 w-full items-center justify-center text-white/50">
        <div className="flex w-full flex-col gap-12 lg:flex-row lg:gap-0">
          <div className="font-sm flex flex-col justify-between gap-2 lg:w-[1000px]">
            <Image
              src="/assets/logo-full.svg"
              alt="logo-full"
              width={155}
              height={35}
            />
            <div>
              <p>
                CSGOLD.bet is owned and operated by Opuline LTD located at
                Kalymnou 1, 6037, Larnaca, Cyprus.
              </p>
              <p>©️ All rights reserved.</p>
            </div>
          </div>
          <div className="flex w-auto justify-between lg:gap-24">
            <div className="flex h-[170px] w-[120px] flex-col gap-2 lg:h-[150px]">
              <div className="font-sm font-normal">// LINKS</div>
              <div className="flex flex-col gap-1 font-normal text-white">
                <a href="/affiliates">Affiliates</a>
                <a href="/rewards">Rewards</a>
                <a href="/provably-fair">Provably Fair</a>
                <a href="/tos">TOS</a>
                <a href="/faq">FAQ</a>
              </div>
            </div>
            <div className="flex h-[170px] w-[120px] flex-col gap-2 lg:h-[150px]">
              <div className="font-sm text-right font-normal">// COMMUNITY</div>
              <div className="flex flex-col gap-1 text-right font-normal text-white">
                <a href="https://x.com/csgoldbet">X (Twitter)</a>
                <a href="https://bsky.app/profile/csgold.bsky.social">
                  Bluesky
                </a>
                <a href="https://discord.com/invite/wdkQZ5EkaG">Discord</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
