"use client";

import { twMerge } from "tailwind-merge";

import type { INotification } from "@/contexts/NotificationContext/types";
import Notification from "@/icons/notification.svg";

interface NotificationCardProps {
  notification: INotification;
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

  return (
    <div
      className="relative mr-[6px] flex w-full items-center gap-3 rounded bg-gray-secondary p-3 text-white shadow-gray"
      style={{ direction: "ltr" }}
    >
      <div className="bg-gray-21 flex size-full min-h-14 w-14 items-center justify-center rounded-l-md">
        <div
          className={twMerge(
            "flex items-center justify-center",
            getColorByType(notification.type),
          )}
        >
          <Notification className="!size-5" />
        </div>
      </div>
      <div className="flex w-full flex-col gap-1">
        <div className="text-sm font-bold">{notification.type}</div>
        <div className="text-sm text-foreground">{notification.content}</div>
      </div>
    </div>
  );
};

export { NotificationCard };
