"use client";

import { useEffect, useRef } from "react";

import { type INotificationDropDownProps } from "@/contexts/NotificationContext/types";

import { NotificationCard } from "./notification-card";
const NotificationDropDown = ({
  notifications,
  dropDownOpen,
  setPage,
}: INotificationDropDownProps) => {
  const observerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && notifications.length > 0) {
          setPage((prev) => prev + 1); // loadMore();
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
        observer.unobserve(observerRef.current); // Cleanup observer
      }
    };
  }, [notifications]);

  if (!dropDownOpen) return null;
  return (
    <>
      <div className="absolute right-[64px] top-[64px] z-[1000] flex max-h-[21rem] w-full max-w-[420px] flex-col rounded bg-[#1a1c25] p-4 py-2 text-white shadow-dark-secondary-box max-[1200px]:w-[90%]">
        <div className="flex w-full justify-between pb-2">
          <p className="flex items-center gap-1.5 text-lg font-semibold text-white">
            Notifications
          </p>
        </div>
        <div
          className=" ml-[-18px] flex flex-col gap-3 overflow-x-hidden overflow-y-scroll"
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
