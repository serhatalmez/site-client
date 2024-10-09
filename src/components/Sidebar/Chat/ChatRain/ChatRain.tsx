import React, { useState, useEffect } from "react";
import Image from "next/image";
import "@/components/Sidebar/Chat/ChatRain/ChatRain.scss";
import { IRain } from "@/contexts/ChatContext/types";
import { Modal } from "@/components/Modal";
import { Button } from "@/components/Button";

interface ChatRainProps {
  rain: IRain;
  onJoinRain: () => void;
  onTipRain: (amount: number) => void;
}

const ChatRain: React.FC<ChatRainProps> = ({ rain, onJoinRain, onTipRain }) => {
  const [timeLeft, setTimeLeft] = useState<string>("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [tipAmount, setTipAmount] = useState<number>(0);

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

  const handleTipClick = () => {
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setTipAmount(0);
  };

  const handleTipSubmit = () => {
    onTipRain(tipAmount);
    handleModalClose();
  };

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
            <div className="text">
              {rain.updatedPrize ? rain.updatedPrize.toFixed(2) : "Waiting.."}
            </div>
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
            onClick={handleTipClick}
            aria-label="Tip"
          >
            TIP
          </button>
        </div>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        title="Rain Tip"
        className="rain-tip-modal"
      >
        <div className="rain-tip-content">
          <div className="rain-tip-form">
            <div className="input-group">
              <label htmlFor="tipAmount">Enter tip amount:</label>
              <input
                type="number"
                id="tipAmount"
                value={tipAmount}
                onChange={(e) => setTipAmount(Number(e.target.value))}
                min="0"
              />
            </div>
            <div className="tip-info">
              <p>Tip the rain pool to increase the prize pool for everyone!</p>
            </div>
            <div className="buttons">
              <Button type="primary" onClick={handleTipSubmit}>
                Submit Tip
              </Button>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export { ChatRain };
