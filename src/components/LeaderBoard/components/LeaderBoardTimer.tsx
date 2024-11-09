import React, { useEffect, useState } from "react";

interface LeaderboardTimerProps {
  endDate: string | undefined;
}

const LeaderboardTimer: React.FC<LeaderboardTimerProps> = ({ endDate }) => {
  const [timeLeft, setTimeLeft] = useState("00:00:00:00");

  useEffect(() => {
    const updateTimer = () => {
      if (endDate) {
        const end = new Date(endDate).getTime();
        const now = new Date().getTime();
        const difference = end - now;

        if (difference > 0) {
          const days = Math.floor(difference / (1000 * 60 * 60 * 24));
          const hours = Math.floor(
            (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
          );
          const minutes = Math.floor(
            (difference % (1000 * 60 * 60)) / (1000 * 60),
          );
          const seconds = Math.floor((difference % (1000 * 60)) / 1000);

          setTimeLeft(
            `${days.toString().padStart(2, "0")}:${hours
              .toString()
              .padStart(2, "0")}:${minutes
              .toString()
              .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`,
          );
        } else {
          setTimeLeft("00:00:00:00");
        }
      } else {
        setTimeLeft("00:00:00:00");
      }
    };

    updateTimer();
    const timer = setInterval(updateTimer, 1000);

    return () => clearInterval(timer);
  }, [endDate]);

  return (
    <div className="10,10,10 rgb flex flex-row items-center gap-10 rounded-md border border-[#111111] px-4 py-2.5">
      <span className="text-xs font-bold uppercase text-gold-main">DAILY</span>
      <span className="text-xs font-bold text-white">{timeLeft}</span>
    </div>
  );
};

export default LeaderboardTimer;
