"use client";

import toast, { resolveValue, Toaster as ToasterHot } from "react-hot-toast";
import { twMerge } from "tailwind-merge";

import { Icons } from "@/constants/icons";

import { Button } from "../ui/button";

const Toaster = () => {
  return (
    <ToasterHot
      position="bottom-right"
      toastOptions={{
        duration: 1000000,
      }}
    >
      {(t) => {
        const type = t.type === "blank" ? "info" : t.type;

        return (
          <div className="flex w-96 flex-col items-end">
            <div
              className={twMerge(
                "relative w-full max-w-96 overflow-hidden rounded-md border border-gray-b bg-dark-secondary opacity-0 transition-all",
                t.visible ? "opacity-100" : "opacity-0",
              )}
            >
              <div
                className={twMerge(
                  "-z-1 absolute -left-4 -top-4 size-20 rounded-full opacity-20 blur-[20px]",
                  type === "success" && "bg-success-toast",
                  type === "info" && "bg-info-toast",
                  type === "error" && "bg-error-toast",
                )}
              />

              <div className="z-10 flex justify-between p-4">
                <div className="flex flex-col items-start gap-1">
                  <div className={`flex items-center justify-center gap-2`}>
                    {type === "success" && (
                      <Icons.SuccessToaster className="size-6" />
                    )}

                    {type === "info" && (
                      <Icons.InfoToaster className="size-6" />
                    )}

                    {type === "error" && (
                      <Icons.ErrorToaster className="size-6" />
                    )}
                    <p
                      className={twMerge(
                        "font-semibold",
                        type === "success" && "text-success-toast",
                        type === "info" && "text-info-toast",
                        type === "error" && "text-error-toast",
                      )}
                    >
                      {type.toUpperCase()}
                    </p>
                  </div>

                  <div className="flex flex-col items-start">
                    <p className="text-white">{resolveValue(t.message, t)}</p>
                  </div>
                </div>

                <Button
                  variant={"secondary"}
                  size="xs-icon"
                  className="text-xs"
                  onClick={() => toast.dismiss(t.id)}
                >
                  X
                </Button>
              </div>
            </div>
          </div>
        );
      }}
    </ToasterHot>
  );
};

export { Toaster };
