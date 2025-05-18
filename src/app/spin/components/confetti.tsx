import React, { forwardRef, useImperativeHandle, useRef } from "react";

const Confetti = forwardRef((_, ref) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useImperativeHandle(ref, () => ({
    trigger({ count = 18, color = "#0ff", originX = "50%", originY = "50%" }) {
      const container = containerRef.current;
      if (!container) return;

      for (let i = 0; i < count; i++) {
        const el = document.createElement("div");
        el.className =
          "absolute w-[7px] h-[7px] rounded-full opacity-80 pointer-events-none animate-[pop_1s_ease-out_forwards]";
        el.style.background = color;
        el.style.boxShadow = `0 0 8px ${color}`;
        el.style.left = originX;
        el.style.top = originY;

        const angle = Math.random() * 2 * Math.PI;
        const distance = 80 + Math.random() * 40;
        const x = `${Math.cos(angle) * distance}px`;
        const y = `${Math.sin(angle) * distance}px`;

        el.style.setProperty("--x", x);
        el.style.setProperty("--y", y);

        container.appendChild(el);
        setTimeout(() => container.removeChild(el), 1000);
      }
    },
  }));

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute size-full overflow-visible"
    >
      <style>
        {`
            @keyframes pop {
              0% {
                transform: translate(0, 0) scale(1);
                opacity: 1;
              }
              100% {
                transform: translate(var(--x), var(--y)) scale(0.5);
                opacity: 0;
              }
            }
          `}
      </style>
    </div>
  );
});

Confetti.displayName = "Confetti";

export default Confetti;
