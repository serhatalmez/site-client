import React, { useState } from "react";
import Image from "next/image";

import "@/components/Sidebar/Chat/ChatRain/ChatRain.scss";

const ChatRain = () => {
  const [active, setActive] = useState(true);
  const [showCaptcha, setShowCaptcha] = useState(false);

  const onhCaptchaVerify = (token: string) => {
    // Handle hCaptcha verification
    console.log("Captcha Verified: ", token);
  };

  return (
    <div>
      <div
        className={`scoped-class-app-sidebar-chat-rain ${
          active ? "active" : ""
        } ${showCaptcha ? "captcha-active" : ""}`}
      >
        <div className="wrapper gradient-border gradient-border-gold">
          {!showCaptcha ? (
            <>
              <div className="rain-icon">
                <Image
                  width={40}
                  height={40}
                  src="/assets/img/app/sidebar/chat/rain-cloud.png"
                  alt="Rain Cloud"
                />
              </div>

              <div className="event-info">
                <span className="prize">
                  <Image
                    width={20}
                    height={20}
                    src="/assets/img/app/single-coin.png"
                    alt="Coin"
                  />
                  <span>{10}</span>&nbsp;RAIN INCOMING
                </span>
                <div className="remaining-time">
                  <span className="color-white">{10}</span>
                  <span> left to enter...</span>
                </div>
              </div>
            </>
          ) : (
            <div className="captcha-wrap">
              {/* <HCaptcha
                sitekey="30a8dcf5-481e-40d1-88de-51ad22aa8e97"
                onVerify={onhCaptchaVerify}
              /> */}
            </div>
          )}

          {!showCaptcha && (
            <>
              <div
                className="general-button button-primary join-button"
                onClick={() => setShowCaptcha(true)}
              >
                <span>Join</span>
              </div>

              <div
                className="close-button gradient-border gradient-border-gold"
                onClick={() => setActive(false)}
              >
                <Image
                  src="/assets/img/app/x.svg"
                  alt="Close"
                  width={24}
                  height={24}
                />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export { ChatRain };
