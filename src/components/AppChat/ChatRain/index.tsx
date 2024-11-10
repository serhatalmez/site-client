import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/Modal";
import { useAppContext } from "@/contexts/AppContext";
import type { IRain } from "@/contexts/RainContext/types";
import { Icons } from "@/constants/icons";


interface ChatRainProps {
    rain: IRain;
    onJoinRain: () => void;
    onTipRain: (amount: number) => void;
}

const ChatRain: React.FC<ChatRainProps> = ({ rain, onJoinRain, onTipRain }) => {
    const { me, getServerTime } = useAppContext();
    const [timeLeft, setTimeLeft] = useState<string>("");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [tipAmount, setTipAmount] = useState<string>("");
    const [playerJoined, setPlayerJoined] = useState<boolean>(false);

    useEffect(() => {
        if (rain.entries && rain.entries.length > 0 && !playerJoined && me) {
            if (rain.entries.includes(me.id)) {
                setPlayerJoined(true);
            }
        } else {
            setPlayerJoined(false);
        }
    }, [me, rain]);

    useEffect(() => {
        const calculateTimeLeft = () => {
            const endDate = new Date(rain.updatedTimer);
            const difference = endDate.getTime() - getServerTime();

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
    }, [getServerTime, rain.updatedTimer]);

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
            alert("Please enter a valid positive number");
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = e.target;
        if (value === "" || /^\d*\.?\d*$/.test(value)) {
            setTipAmount(value);
        }
    };

    return (
                    <div className="fixed top-16 z-10 flex h-20 w-[260px] items-center justify-between overflow-hidden rounded-xl border border-gray-17 bg-gray-main/85 backdrop-blur-md">
                    <div className="ml-2 flex items-center gap-[11px]">
                      <Icons.Coin className="size-9" />
                      <span className="flex flex-col font-normal">
                        <span className="text-sm text-white"> {rain.updatedPrize ? rain.updatedPrize.toFixed(2) : "Waiting.."}</span>
                        <span className="text-xs text-white/50">Rain pool</span>
                      </span>
                    </div>
                    <div className="mr-2 flex items-center gap-[13px]">
                      <Button variant="secondary" className="size-8"  onClick={handleTipClick}>
                        <Icons.TipRain />
                      </Button>
                      <Button
                        variant="spriteSecondary"
                        shadows="gold"
                        className="h-8 w-[60px]"
                        onClick={onJoinRain}
                      >
                         {playerJoined ? "Joined" : "Join"}
                      </Button>
                    </div>
                    <span className="absolute bottom-0 w-full h-px bg-primary"></span>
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

                        <Button
                            shadows="gold"
                            className="h-8 w-[60px]"
                            onClick={handleTipSubmit}
                        >
                            Confirm
                        </Button>
                        </div>
                    </div>
                </div>
            </Modal>
                  </div>
    );
};

export { ChatRain };