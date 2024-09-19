import React, { useState } from "react";
import Image from "next/image";

import "@/components/Sidebar/Chat/ChatRain/ChatRain.scss";
import { IRain } from "@/contexts/ChatContext/types";

interface ChatRainProps {
  rain: IRain;
  onJoinRain: () => void;
}

const ChatRain: React.FC<ChatRainProps> = ({ rain, onJoinRain }) => {
  const [active, setActive] = useState(true);
  console.log("Rain", rain);
  return (
    <div>
      <div
        className={`scoped-class-app-sidebar-chat-rain ${
          active ? "active" : ""
        }`}
      >
        <div className="wrapper gradient-border gradient-border-gold">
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
              <span className="color-white">{rain.updatedPrize ?? "...."}</span>
              &nbsp;RAIN INCOMING
            </span>
            <div className="remaining-time">
              <span className="color-white"></span>
              {(() => {
                const now = new Date();
                const updatedTime = new Date(rain.updatedTimer);
                const timeDiff = updatedTime.getTime() - now.getTime();
                if (isNaN(timeDiff) || timeDiff <= 0) {
                  return ".....";
                }
                const minutes = Math.floor((timeDiff / 1000 / 60) % 60);
                const seconds = Math.floor((timeDiff / 1000) % 60);
                return `${minutes}m ${seconds}s left to enter...`;
              })()}
            </div>
          </div>

          <div
            className="general-button button-primary join-button"
            onClick={() => onJoinRain()}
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
        </div>
      </div>
    </div>
  );
};

export { ChatRain };
