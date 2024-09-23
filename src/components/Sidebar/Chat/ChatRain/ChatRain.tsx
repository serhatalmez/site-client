import React, { useState, useEffect } from "react";
import Image from "next/image";

import "@/components/Sidebar/Chat/ChatRain/ChatRain.scss";
import { IRain } from "@/contexts/ChatContext/types";

interface ChatRainProps {
  rain: IRain;
  onJoinRain: () => void;
  onTipRain: () => void;
}

const ChatRain: React.FC<ChatRainProps> = ({ rain, onJoinRain, onTipRain }) => {
  const [timeLeft, setTimeLeft] = useState<string>("");

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const endDate = new Date(rain.updatedTimer);
      const difference = endDate.getTime() - now.getTime();

      if (difference > 0) {
        const minutes = Math.floor((difference / 1000 / 60) % 60);
        const seconds = Math.floor((difference / 1000) % 60);

        return `${minutes}m ${seconds}s`;
      }

      return "Time's up!";
    };

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [rain.updatedTimer]);

  return (
    <div className="scoped-class-app-sidebar-chat-rain">
      <div className="wrapper gradient-border gradient-border-gold">
        <div className="event-info">
          <div className="image">
            <Image
              width={32}
              height={32}
              src="/assets/img/app/chips.svg"
              alt="Coin"
              priority
            />
          </div>
          <div className="prize-info">
            <div className="text">{rain.updatedPrize ?? "Waiting.."}</div>
            <div className="rain-pool-text">RAIN POOL</div>
            <div style={{ color: "white" }}>{timeLeft || "Calculating..."}</div>
          </div>
        </div>
        <div className="buttons">
          <button
            className="general-button button-primary join-button"
            onClick={onJoinRain}
            aria-label="Join Rain"
          >
            JOIN
          </button>
          <button
            className="general-button button-secondary tip-button"
            onClick={onTipRain}
            aria-label="Tip"
          >
            TIP
          </button>
        </div>
      </div>
    </div>
  );
};

export { ChatRain };
