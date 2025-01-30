"use client";

import { XIcon } from "lucide-react";
import { useEffect, useRef } from "react";

import { useNotificationContext } from "@/contexts/NotificationContext/NotificationContext";

import { NotificationCard } from "./notification-card";
import { Button } from "./ui/button";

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
        <div className="absolute right-0 top-16 flex max-h-80 z-[1000] w-96 flex-col rounded bg-dark-secondary shadow-dark-secondary-box  p-3 text-white max-[1200px]:w-[90%] drop-shadow-xl">
          <div className="flex w-full justify-between pb-3">
            <div className="flex items-center gap-1.5 font-semibold text-white">
              Notifications
            </div>
            <Button
              variant="ghost"
              size="sm-icon"
              onClick={() => setTabVisible(false)}
              className="!px-0"
            >
              <XIcon className="!size-5" />
            </Button>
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
