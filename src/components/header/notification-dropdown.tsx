"use client";

import { Trans } from "@lingui/react/macro";
import type { Dispatch, SetStateAction } from "react";
import { useEffect, useRef } from "react";
import { twMerge } from "tailwind-merge";

import { type NotificationInterface } from "@/features/notification/types";
import CloseIcon from "@/icons/close.svg";
import Ghost from "@/icons/ghost.svg";
import Notification from "@/icons/notification.svg";

import { Button } from "../ui/button";
import { NotificationCard } from "./notification-card";

interface NotificationDropDownProps {
  notifications: NotificationInterface[];
  dropDownOpen: boolean;
  setPage: Dispatch<SetStateAction<number>>;
  className?: string;
  navbar?: boolean;
  onClose?: () => void;
}

const NotificationDropDown = ({
  notifications,
  dropDownOpen,
  navbar,
  setPage,
  className,
  onClose,
}: NotificationDropDownProps) => {
  const observerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && notifications.length > 0) {
          setPage((prev) => prev + 1);
        }
      },
      {
        root: null,
        rootMargin: "40px",
        threshold: 0.1,
      },
    );

    if (observerRef.current) {
      observer.observe(observerRef.current);
    }

    return () => {
      if (observerRef.current) {
        // eslint-disable-next-line react-hooks/exhaustive-deps
        observer.unobserve(observerRef.current);
      }
    };
  }, [notifications, setPage]);

  // const debugNotification: NotificationInterface = {
  //   id: "debug-notification",
  //   userId: "debug-user",
  //   type: "SUCCESS",
  //   code: NotificationCodeEnum.PAYMENT_IN_PROGRESS,
  //   additionalData: {
  //     type: "PAYMENT_IN_PROGRESS",
  //     amount: 0,
  //     provider: "SKINSBACK",
  //     way: "INCOMING",
  //   },
  //   isRead: false,
  //   isHidden: false,
  //   createdAt: new Date().toISOString(),
  // };

  if (!dropDownOpen) return null;
  return (
    <>
      <div
        className={twMerge(
          "lg:-left-[390px] absolute lg:w-[420px] top-12 mt-1 z-[1000] flex max-h-[21rem] w-full max-w-[420px] flex-col rounded gap-6 shadow-xl border border-dark-1 bg-dark-1 p-6 text-white max-[1200px]:w-[90%]",
          className &&
            className === "popup-notification-center" &&
            "!w-full right-0 !max-w-full top-0 p-6 max-h-80",
          navbar && "!border-none",
        )}
      >
        <div className="flex w-full justify-between">
          <div className="flex items-center gap-2 font-semibold text-white">
            <Notification className="size-4 text-light-3" />
            <Trans id="navbar.notifications">Notifications</Trans>
          </div>
          {onClose && (
            <Button variant="ghost" size={"xs-icon"} onClick={onClose}>
              <CloseIcon className="!size-3" />
            </Button>
          )}
        </div>
        <div
          className={twMerge(
            "hide-scrollbar flex flex-col gap-2 overflow-x-hidden overflow-y-scroll",
            className && className === "popup-notification-center" && "ml-0",
          )}
          style={{ direction: "rtl" }} // Moves scrollbar to the left
        >
          {notifications.map((notification) => (
            <NotificationCard
              key={notification.id}
              notification={notification}
            />
          ))}
          {notifications.length === 0 && (
            <div className="flex h-64 w-full flex-col items-center justify-center gap-6 text-sm font-semibold text-light-4">
              <Ghost className="size-8 text-light-4" />
              <div className="flex w-full flex-col items-center gap-3">
                <span className="text-sm font-semibold text-light-1">
                  <Trans id="notification.no_notifications_yet">
                    No Notifications Yet
                  </Trans>
                </span>
                <span className="text-sm font-medium text-light-4">
                  <Trans id="notification.site_activity_visible_here">
                    Your site activity will be visible here
                  </Trans>
                </span>
              </div>
            </div>
          )}
          {/* Observer div to trigger loading more notifications */}
          <div ref={observerRef} className="observer-div" />
        </div>
      </div>
    </>
  );
};

export { NotificationDropDown };
