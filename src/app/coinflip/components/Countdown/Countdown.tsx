import "@/app/coinflip/components/Countdown/Countdown.css";

import React, { useEffect, useState } from "react";

interface CountdownTimerProps {
  time: number;
  onEnd?: () => void;
}

const CountdownTimer: React.FC<CountdownTimerProps> = ({ time, onEnd }) => {
  const [currentTime, setCurrentTime] = useState(time);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    if (currentTime <= 0) {
      setFadeOut(true);
      const fadeOutTimer = setTimeout(() => {
        if (onEnd) onEnd();
        clearTimeout(fadeOutTimer);
      }, 1000);
      return;
    }

    const timer = setTimeout(() => {
      setCurrentTime((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [currentTime, onEnd]);

  return (
    <div
      className={`flex items-center justify-center text-4xl font-bold transition-opacity duration-1000 ${
        fadeOut ? "opacity-0" : "opacity-100"
      }`}
    >
      <div
        key={currentTime}
        className="text-gold-main transition-transform duration-500 ease-out"
        style={{
          opacity: 0,
          transform: "translateY(-20px)",
          animation: "fadeIn 0.5s ease-out forwards",
        }}
      >
        {currentTime}
      </div>
    </div>
  );
};

export { CountdownTimer };
