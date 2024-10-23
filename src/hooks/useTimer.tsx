import { useEffect, useState } from "react";

// return day, hour, minute, second
const useTimer = (initialTime: number) => {
  const [time, setTime] = useState(initialTime);
  useEffect(() => {
    const timer = setInterval(() => {
      setTime((prevTime) => prevTime - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);
  if (initialTime <= 0) {
    return {
      day: "00",
      hour: "00",
      minute: "00",
      second: "00",
    };
  }

  const day = Math.floor(time / 86400);
  const hour = Math.floor((time % 86400) / 3600);
  const minute = Math.floor((time % 3600) / 60);
  const second = time % 60;

  const convertToString = (value: number) => {
    return value < 10 ? `0${value}` : value.toString();
  };

  return {
    day: convertToString(day),
    hour: convertToString(hour),
    minute: convertToString(minute),
    second: convertToString(second),
  };
};

export { useTimer };
