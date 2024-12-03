/* eslint-disable react/jsx-no-comment-textnodes */
import Image from "next/image";
import React from "react";

function Footer() {
  return (
    <div className="relative mt-16 flex min-h-72 w-full items-center justify-center bg-gradient-to-b from-[#0A0A0A] to-[#080808] px-16 py-4">
      <div className="flex h-auto min-h-24 w-full items-center justify-center text-white/50">
        <div className="flex w-full">
          <div className="font-sm flex w-[1000px] flex-col justify-between gap-2">
            <Image
              src="/assets/logo-full.svg"
              alt="logo-full"
              width={155}
              height={35}
            />
            <div className="footer-copyright">
              <p>
                CSGOLD.bet is owned and operated by Opuline LTD located at
                Kalymnou 1, 6037, Larnaca, Cyprus.
              </p>
              <p>©️ All rights reserved.</p>
            </div>
          </div>
          <div className="flex w-auto gap-24">
            <div className="flex h-[150px] w-[120px] flex-col gap-2">
              <div className="font-sm font-normal">// LINKS</div>
              <div className="flex flex-col gap-1 font-normal text-white">
                <a href="https://csgold.bet/affiliates">Affiliates</a>
                <a href="https://csgold.bet/rewards">Rewards</a>
                <a href="https://csgold.bet/provably-fair">Provably Fair</a>
                <a href="https://csgold.bet/tos">TOS</a>
                <a href="https://csgold.bet/faq">FAQ</a>
              </div>
            </div>
            <div className="flex h-[150px] w-[120px] flex-col gap-2">
              <div className="font-sm font-normal">// COMMUNITY</div>
              <div className="flex flex-col gap-1 font-normal text-white">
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
