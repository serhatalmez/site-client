/* eslint-disable react/jsx-no-comment-textnodes */
import React from "react";
import Image from "next/image";
import "@/app/footer/page.scss";

function Footer() {
  return (
    <div className="flex justify-center items-center py-8 px-24 bg-dark-secondary color-white">
      <div className="w-full h-auto min-h-24">
        <div className="footer-container">
          <div className="footer-logo-side">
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
          <div className="footer-row">
            <div className="footer-row-title">// LINKS</div>
            <div className="footer-row-description">
              <a href="https://csgold.bet/affiliates">Affiliates</a>
              <a href="https://csgold.bet/rewards">Rewards</a>
              <a href="https://csgold.bet/provably-fair">Provably Fair</a>
              <a href="https://csgold.bet/tos">TOS</a>
              <a href="https://csgold.bet/faq">FAQ</a>
            </div>
          </div>
          <div className="footer-row">
            <div className="footer-row-title">// COMMUNITY</div>
            <div className="footer-row-description">
              <a href="https://x.com/csgoldbet">X (Twitter)</a>
              <a href="https://bsky.app/profile/csgold.bsky.social">Bluesky</a>
              <a href="https://discord.com/invite/wdkQZ5EkaG">Discord</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
