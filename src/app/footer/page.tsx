/* eslint-disable react/jsx-no-comment-textnodes */
import React from "react";
import Image from "next/image";
import "@/app/footer/page.scss";

function Footer() {
  return (
    <div className="flex w-full justify-center relative items-center py-4 px-16 bg-gradient-to-b from-[#0A0A0A] to-[#080808] min-h-[18rem] mt-16">
      <div className="w-full h-full absolute overflow-hidden flex items-start py-8 justify-center z-0 opacity-5">
        <Image
          src={"/assets/v2/footer-logo.svg"}
          alt="footer-logo"
          width={480}
          height={540}
        />
      </div>
      <div className="w-full h-full absolute overflow-hidden flex items-end justify-center z-1">
        <div className="w-full h-12 bg-gradient-to-t from-[#080808] to-[#080808]/0"></div>
      </div>
      <div className="w-full h-auto min-h-24 flex justify-center items-center text-white/50 z-2">
        <div className="w-full flex">
          <div className="w-[1000px] flex justify-between flex-col gap-2 font-sm">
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
          <div className="w-auto flex gap-24">
            <div className="w-[120px] h-[150px] flex flex-col gap-2">
              <div className="font-sm font-normal">// LINKS</div>
              <div className="flex flex-col gap-1 font-normal text-white">
                <a href="https://csgold.bet/affiliates">Affiliates</a>
                <a href="https://csgold.bet/rewards">Rewards</a>
                <a href="https://csgold.bet/provably-fair">Provably Fair</a>
                <a href="https://csgold.bet/tos">TOS</a>
                <a href="https://csgold.bet/faq">FAQ</a>
              </div>
            </div>
            <div className="w-[120px] h-[150px] flex flex-col gap-2">
              <div className="font-sm font-normal">// COMMUNITY</div>
              <div className="flex flex-col gap-1 font-normal text-white">
                <a href="https://x.com/csgoldbet">X (Twitter)</a>
                <a href="https://bsky.app/profile/csgold.bsky.social">Bluesky</a>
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
