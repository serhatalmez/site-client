"use client";

import { twMerge } from "tailwind-merge";

import { NotificationCodeToTitle } from "@/features/notification/constants";
import { type NotificationInterface } from "@/features/notification/types";
import Notification from "@/icons/notification.svg";
import parseNotification from "@/lib/parseNotification";

interface NotificationCardProps {
  notification: NotificationInterface;
}

const NotificationCard: React.FC<NotificationCardProps> = ({
  notification,
}) => {
  const getColorByType = (type: string) => {
    switch (type) {
      case "SUCCESS":
        return "text-green-500";
      case "ERROR":
        return "text-red-500";
      case "INFO":
        return "text-blue-500";
      default:
        return "text-green-500";
    }
  };

  const getBgColorByType = (type: string) => {
    switch (type) {
      case "SUCCESS":
        return "bg-green-500/10";
      case "ERROR":
        return "bg-red-500/10";
      case "INFO":
        return "bg-blue-500/10";
      default:
        return "bg-green-500/10";
    }
  };

  return (
    <div
      className={twMerge(
        "relative flex w-full items-center gap-3 rounded text-white pl-3",
        getBgColorByType(notification.type),
      )}
      style={{ direction: "ltr" }}
    >
      <div
        className={twMerge(
          "flex size-16 items-center justify-center rounded-l-md",
        )}
      >
        <div
          className={twMerge(
            "flex items-center justify-center size-full",
            getColorByType(notification.type),
          )}
        >
          <Notification className="!size-5" />
        </div>
      </div>
      <div className="flex w-full flex-col gap-3 rounded-r bg-dark-1 p-3 px-4">
        <div className="text-sm font-bold capitalize">
          {NotificationCodeToTitle[notification.code]
            ? NotificationCodeToTitle[notification.code]
            : notification.type.toLowerCase()}
        </div>
        {parseNotification(notification)}
      </div>
    </div>
  );
};

export { NotificationCard };
