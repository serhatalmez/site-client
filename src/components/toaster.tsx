"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import toast, { resolveValue, Toaster as ToasterHot } from "react-hot-toast";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import ErrorToaster from "@/icons/error_toaster.svg";
import InfoToaster from "@/icons/info_filled.svg";
import SuccessToaster from "@/icons/check.svg";
import Close from "@/icons/close.svg";
import { useAppStore } from "@/features/app/store";

import { Button } from "./ui/button";

const notiDuration = 5000;

// Separate component to handle the timer logic
const ToastTimer = ({
  id,
  createdAt,
  type,
}: {
  id: string;
  createdAt: number;
  type: string;
}) => {
  const [remainingTime, setRemainingTime] = useState(5000);
  const intervalRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      const remaining = createdAt + notiDuration - Date.now();
      setRemainingTime(Math.max(0, remaining));

      if (remaining <= 0) {
        clearInterval(intervalRef.current);
      }
    }, 10);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [id, createdAt]);

  const widthPercentage = (remainingTime / notiDuration) * 100;

  return (
    <div
      className={twMerge(
        "h-0.5 bg-red-2",
        type === "success" && "bg-green-2",
        type === "info" && "bg-yellow-2",
        type === "error" && "bg-red-2",
      )}
      style={{ width: `${widthPercentage}%` }}
    ></div>
  );
};

const Toaster = () => {
  const [mounted, setMounted] = useState(false);
  const { isChatOpen } = useAppStore(
    useShallow((state) => ({
      isChatOpen: state.sidebarStates.chat,
    })),
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return createPortal(
    <ToasterHot
      position="bottom-right"
      containerStyle={{
        bottom: "12px",
        right: isChatOpen ? "calc(var(--chat-width) + 12px)" : "12px",
        zIndex: 99999,
      }}
      toastOptions={{
        duration: 5000,
      }}
    >
      {(t) => {
        const type = t.type === "blank" ? "info" : t.type;

        return (
          <div
            className={twMerge(
              "flex w-96 flex-col items-end transition-all duration-300",
            )}
          >
            <div
              className={twMerge(
                "relative w-full max-w-96 overflow-hidden rounded-lg bg-dark-1 opacity-0 transition-all",
                t.visible ? "opacity-100" : "opacity-0",
              )}
            >
              <div className="relative z-10 flex justify-between pb-4 pl-5 pt-3">
                <div
                  className={twMerge(
                    "text-sm font-semibold flex flex-row justify-center items-center gap-5",
                    type === "success" && "text-green-2",
                    type === "info" && "text-yellow-2",
                    type === "error" && "text-red-2",
                  )}
                >
                  {type === "success" && <SuccessToaster className="size-5" />}

                  {type === "info" && <InfoToaster className="size-5" />}

                  {type === "error" && <ErrorToaster className="size-5" />}
                  <div className="flex flex-col items-start gap-1.5">
                    <p className="capitalize">{type}</p>
                    <div className="flex flex-col items-start text-xs">
                      <p className="font-medium  text-light-1/90">
                        {resolveValue(t.message, t)}
                      </p>
                    </div>
                  </div>
                </div>

                <Button
                  variant="link"
                  size="xs-icon"
                  className="absolute right-5 top-4"
                  onClick={() => toast.dismiss(t.id)}
                >
                  <Close className="!size-3 text-light-4" />
                </Button>
              </div>
              <ToastTimer id={t.id} createdAt={t.createdAt} type={type} />
            </div>
          </div>
        );
      }}
    </ToasterHot>,
    document.body,
  );
};

export { Toaster };
