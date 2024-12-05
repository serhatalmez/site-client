import { Snowflake as SnowflakeIcon } from "lucide-react";
import React, { useEffect, useState } from "react";

const SnowflakeElement = ({
  style,
  type,
}: {
  style: React.CSSProperties;
  type: "dot" | "icon";
}) => (
  <div
    className="pointer-events-none absolute text-white opacity-70"
    style={style}
  >
    {type === "dot" ? (
      "•"
    ) : (
      <SnowflakeIcon className="size-4 text-blue-100/70" />
    )}
  </div>
);

const SnowEffect = () => {
  const [snowflakes, setSnowflakes] = useState<
    { id: number; style: React.CSSProperties; type: "dot" | "icon" }[]
  >([]);

  useEffect(() => {
    const createSnowflake = (): {
      id: number;
      style: React.CSSProperties;
      type: "dot" | "icon";
    } => {
      const left = `${Math.random() * 100}%`;
      const animationDuration = 5 + Math.random() * 10;
      const size = Math.random() * 0.5 + 0.5;
      const opacity = Math.random() * 0.6 + 0.2;
      // 20% chance of being an icon instead of a dot
      const type = Math.random() < 0.2 ? "icon" : "dot";

      return {
        id: Math.random(),
        type,
        style: {
          left,
          opacity,
          transform: `scale(${size})`,
          animation: `fall ${animationDuration}s linear infinite`,
        },
      };
    };

    // Create initial snowflakes
    const initialSnowflakes = Array.from({ length: 50 }, createSnowflake);
    setSnowflakes(initialSnowflakes);

    // Add new snowflakes periodically
    const interval = setInterval(() => {
      setSnowflakes((prev) => {
        if (prev.length > 100) return prev;
        return [...prev, createSnowflake()];
      });
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <style>
        {`
          @keyframes fall {
            0% {
              transform: translateY(-10%) rotate(0deg);
            }
            100% {
              transform: translateY(100vh) rotate(360deg);
            }
          }
        `}
      </style>
      {snowflakes.map((snowflake) => (
        <SnowflakeElement
          key={snowflake.id}
          style={snowflake.style}
          type={snowflake.type}
        />
      ))}
    </div>
  );
};

export { SnowEffect };
