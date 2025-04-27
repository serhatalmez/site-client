"use client";

import { useEffect, useRef } from "react";
import { twMerge } from "tailwind-merge";

import { type INotificationDropDownProps } from "@/contexts/NotificationContext/types";
import Notification from "@/icons/notification.svg";

import { NotificationCard } from "./notification-card";
const NotificationDropDown = ({
  notifications,
  dropDownOpen,
  setPage,
  className,
}: INotificationDropDownProps) => {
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
  }, [notifications]);

  if (!dropDownOpen) return null;
  return (
    <>
      <div
        className={twMerge(
          "absolute right-5 top-[64px] z-[1000] flex max-h-[21rem] w-full max-w-[420px] flex-col rounded gap-6 bg-dark-2 p-6 text-white max-[1200px]:w-[90%]",
          className &&
            className === "popup-notification-center" &&
            "!w-full right-0 !max-w-full top-0 p-6 max-h-80",
        )}
      >
        <div className="flex w-full justify-between">
          <div className="flex items-center gap-2 font-semibold text-white">
            <Notification className="text-light-2" />
            Notifications
          </div>
          <div className="cursor-pointer text-sm font-semibold text-light-3">
            Clear All
          </div>
        </div>
        <div
          className={twMerge(
            "hide-scrollbar flex flex-col gap-3 overflow-x-hidden overflow-y-scroll",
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

          <div ref={observerRef} className="observer-div" />
        </div>
      </div>
    </>
  );
};

export { NotificationDropDown };
