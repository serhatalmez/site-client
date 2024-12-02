"use client";

import { useEffect, useRef } from "react";

import { Icons } from "@/constants/icons";
import { useNotificationContext } from "@/contexts/NotificationContext/NotificationContext";

import { NotificationCard } from "./NotificationCard/NotificationCard";

const NotificationCenter = () => {
  const { notifications, tabVisible, setTabVisible, setPage } =
    useNotificationContext();

  const observerRef = useRef<HTMLDivElement | null>(null);

  const loadMore = () => {
    setPage((prev) => prev + 1);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && notifications.length > 0) {
          loadMore();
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [notifications]);

  return (
    <>
      {tabVisible && (
        // eslint-disable-next-line tailwindcss/classnames-order
        <div className="absolute right-0 top-16 flex h-72 w-96 flex-col gap-4 rounded-md bg-gray-main p-5 text-white max-[1200px]:w-[90%]">
          <div className="flex w-full justify-between">
            <div className="flex items-center gap-2 text-white">
              <Icons.Bell />
              <span className="font-bold">Notifications</span>
            </div>
            <div
              className="flex size-6 cursor-pointer items-center justify-center bg-gray-secondary"
              onClick={() => {
                setTabVisible(false);
              }}
            >
              <div className="flex size-3 items-center justify-center text-white/50">
                <Icons.Close />
              </div>
            </div>
          </div>
          <div className="hide-scrollbar flex flex-col gap-2 overflow-y-scroll">
            {notifications.map((notification) => (
              <NotificationCard
                key={notification.id}
                notification={notification}
              />
            ))}

            <div ref={observerRef} className="observer-div" />
          </div>
        </div>
      )}
    </>
  );
};

export { NotificationCenter };
