"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import toast, { resolveValue, Toaster as ToasterHot } from "react-hot-toast";
import { twMerge } from "tailwind-merge";

import ErrorToaster from "@/icons/error_toaster.svg";
import InfoToaster from "@/icons/info_toaster.svg";
import SuccessToaster from "@/icons/success_toaster.svg";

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
        "h-px bg-red-500",
        type === "success" && "bg-success-toast",
        type === "info" && "bg-info-toast",
        type === "error" && "bg-error-toast",
      )}
      style={{ width: `${widthPercentage}%` }}
    ></div>
  );
};

const Toaster = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return createPortal(
    <ToasterHot
      position="bottom-right"
      containerStyle={{
        bottom: "80px",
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
                "relative w-full max-w-96 overflow-hidden rounded-md border border-dark-1 bg-dark-2 opacity-0 transition-all",
                t.visible ? "opacity-100" : "opacity-0",
              )}
            >
              <ToastTimer id={t.id} createdAt={t.createdAt} type={type} />
              <div
                className={twMerge(
                  "-z-1 absolute -left-2 -top-2 size-16 rounded-full opacity-20 blur-[20px]",
                  type === "success" && "bg-success-toast",
                  type === "info" && "bg-info-toast",
                  type === "error" && "bg-error-toast",
                )}
              />

              <div className="z-10 flex justify-between p-3">
                <div className="flex flex-col items-start gap-1">
                  <div className={`flex items-center justify-center gap-2`}>
                    {type === "success" && (
                      <SuccessToaster className="size-4" />
                    )}

                    {type === "info" && <InfoToaster className="size-4" />}

                    {type === "error" && <ErrorToaster className="size-4" />}

                    <p
                      className={twMerge(
                        "text-sm font-semibold",
                        type === "success" && "text-success-toast",
                        type === "info" && "text-info-toast",
                        type === "error" && "text-error-toast",
                      )}
                    >
                      {type.toUpperCase()}
                    </p>
                  </div>

                  <div className="flex flex-col items-start text-sm">
                    <p className="text-white">{resolveValue(t.message, t)}</p>
                  </div>
                </div>

                <Button
                  variant="secondary"
                  size="xs-icon"
                  onClick={() => toast.dismiss(t.id)}
                >
                  X
                </Button>
              </div>
            </div>
          </div>
        );
      }}
    </ToasterHot>,
    document.body,
  );
};

export { Toaster };
