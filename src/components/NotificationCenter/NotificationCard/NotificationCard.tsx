"use client";

import { twMerge } from "tailwind-merge";

import { Icons } from "@/constants/icons";
import type { INotification } from "@/contexts/NotificationContext/types";

interface NotificationCardProps {
  notification: INotification;
}

const NotificationCard: React.FC<NotificationCardProps> = ({
  notification,
}) => {
  const getColorByType = (type: string) => {
    switch (type) {
      case "success":
        return "text-green-500";
      case "error":
        return "text-red-500";
      case "warning":
        return "text-yellow-500";
      case "info":
        return "text-blue-500";
      default:
        return "text-green-500";
    }
  };

  return (
    <div className="relative flex min-h-14 w-full items-center gap-4 rounded-md bg-gray-1a text-white">
      <div className="flex size-full min-h-14 w-14 items-center justify-center rounded-l-md bg-gray-21">
        <div
          className={twMerge(
            "flex size-full items-center justify-center",
            getColorByType(notification.type),
          )}
        >
          <Icons.Notification />
        </div>
      </div>
      <div className="flex w-full flex-col">
        <div className="text-xs font-bold">{notification.title}</div>
        <div className="text-xs">{notification.message}</div>
      </div>
    </div>
  );
};

export { NotificationCard };
