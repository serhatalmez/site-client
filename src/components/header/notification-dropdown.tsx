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

  if (!dropDownOpen) return null;

  return (
    <>
      <div
        className={twMerge(
          "lg:-left-[370px] absolute lg:w-[400px] top-12 mt-1 z-[1000] flex max-h-[20rem] w-full max-w-[420px] flex-col rounded-md gap-6 border border-light-5 bg-dark-1 pl-6 pt-6 pr-3 text-white max-[1200px]:w-[90%]",
          navbar &&
            "!w-full !max-w-full top-0 max-h-80 relative bg-dark-2 border-none",
          className,
        )}
      >
        <div className="relative flex w-full justify-between pr-3">
          <div className="flex items-center gap-2 font-semibold text-white">
            <Notification className="size-3.5 text-light-3" />
            <Trans id="navbar.notifications">Notifications</Trans>
          </div>
          {onClose && (
            <Button
              className="absolute -top-2 right-0"
              variant="ghost"
              size={"sm-icon"}
              onClick={onClose}
            >
              <CloseIcon className="!size-3.5" />
            </Button>
          )}
        </div>
        <div className="flex flex-col gap-2 overflow-x-hidden overflow-y-scroll pb-6 pr-3">
          {notifications.map((notification) => (
            <NotificationCard
              key={notification.id}
              notification={notification}
              navbar={navbar}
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
          <div ref={observerRef} className="observer-div -mt-2" />
        </div>
      </div>
    </>
  );
};

export { NotificationDropDown };
