"use client";

import { twMerge } from "tailwind-merge";

import {
  getBgColorByCode,
  getIconByCode,
  getTextColorByCode,
  NotificationCodeToTitle,
} from "@/features/notification/constants";
import type { NotificationInterface } from "@/features/notification/types";
import parseNotification from "@/lib/parseNotification";
import { cn } from "@/lib/utils";

interface NotificationCardProps {
  notification: NotificationInterface;
}

const NotificationCard: React.FC<NotificationCardProps> = ({
  notification,
}) => {
  const IconComponent = getIconByCode(notification.code);
  return (
    <div
      className={twMerge(
        "relative flex w-full items-center gap-3 rounded text-white pl-3",
        getBgColorByCode(notification.code, notification.type),
      )}
      style={{ direction: "ltr" }}
    >
      <div className="flex size-16 items-center justify-center rounded-l-md">
        <div className="flex size-full items-center justify-center">
          {IconComponent && (
            <IconComponent
              className={cn(
                "size-6",
                getTextColorByCode(notification.code, notification.type),
              )}
            />
          )}
        </div>
      </div>
      <div className="flex w-full flex-col gap-3 rounded-r bg-dark-1 p-3 px-4">
        <div className="text-sm font-bold capitalize">
          {notification.additionalData && "way" in notification.additionalData
            ? notification.additionalData.way === "INCOMING"
              ? "Deposit"
              : "Withdraw"
            : NotificationCodeToTitle[notification.code]
              ? NotificationCodeToTitle[notification.code]
              : notification.type.toLowerCase()}
        </div>
        {parseNotification(notification)}
      </div>
    </div>
  );
};

export { NotificationCard };
