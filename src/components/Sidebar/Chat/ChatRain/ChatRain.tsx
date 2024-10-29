import React, { useState, useEffect } from "react";
import Image from "next/image";
import "@/components/Sidebar/Chat/ChatRain/ChatRain.scss";
import { Modal } from "@/components/Modal";
import { Button } from "@/components/Button";
import { IRain } from "@/contexts/RainContext/types";
import { useAppContext } from "@/contexts/AppContext";

interface ChatRainProps {
  rain: IRain;
  onJoinRain: () => void;
  onTipRain: (amount: number) => void;
}

const ChatRain: React.FC<ChatRainProps> = ({ rain, onJoinRain, onTipRain }) => {
  const { me } = useAppContext();
  const [timeLeft, setTimeLeft] = useState<string>("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [tipAmount, setTipAmount] = useState<string>("");
  const [playerJoined, setPlayerJoined] = useState<boolean>(false);

  useEffect(() => {
    if (rain.entries && rain.entries.length > 0 && !playerJoined && me) {
      rain.entries.includes(me.id) && setPlayerJoined(true);
    } else {
      setPlayerJoined(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [me, rain]);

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
    setTipAmount("0");
  };

  const handleTipSubmit = () => {
    const amount = parseFloat(tipAmount);
    if (!isNaN(amount) && amount > 0) {
      onTipRain(amount);
      handleModalClose();
    } else {
      // Handle invalid input (optional)
      alert("Please enter a valid positive number");
    }
  };
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value === "" || /^\d*\.?\d*$/.test(value)) {
      setTipAmount(value);
    }
  };

  return (
    <div className="scoped-class-app-sidebar-chat-rain">
      <div className="rain-drop-textes">
        <p>RAIN DROP RAIN DROP RAIN</p>
        <p>RAIN DROP RAIN DROP RAIN</p>
        <p>RAIN DROP RAIN DROP RAIN</p>
      </div>
      <div className="wrapper gradient-border gradient-border-gold">
        <div className="event-info">
          {/* <div className="image">
            <Image
              width={32}
              height={32}
              src="/assets/img/app/chips.svg"
              alt="Coin"
              priority
            />
          </div> */}
          <div className="prize-info">
            <div className="text">
              {rain.updatedPrize ? rain.updatedPrize.toFixed(2) : "Waiting.."}
            </div>
            <div className="timer"
            >
              <div className="timer-circle" />
              <p>{timeLeft || "Calculating..."}</p>
            </div>
            {/* <div className="rain-pool-text">RAIN POOL</div> */}
          </div>
        </div>
        <div className="buttons">
          <Button
            className="general-button button-primary join-button"
            onClick={onJoinRain}
            disabled={playerJoined}
          >
            {playerJoined ? "JOINED" : "JOIN"}
          </Button>
          <Button
            className="general-button button-primary tip-button"
            onClick={handleTipClick}
          >
            TIP
          </Button>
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
                type="text"
                id="tipAmount"
                value={tipAmount}
                onChange={handleInputChange}
                inputMode="decimal"
              />
            </div>
            <div className="tip-info">
              <p>Tip the rain pool to increase the prize pool for everyone!</p>
            </div>
            <div className="buttons">
              <Button type="primary" onClick={handleTipSubmit}>
                CONFIRM
              </Button>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export { ChatRain };
