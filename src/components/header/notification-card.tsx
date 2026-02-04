"use client";

import Image from "next/image";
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
  navbar?: boolean;
}

const NotificationCard: React.FC<NotificationCardProps> = ({
  notification,

  navbar,
}) => {
  const IconComponent = getIconByCode(notification.code);
  return (
    <div
      className={twMerge(
        "relative flex rounded-lg items-center gap-3 px-3 text-light-3 text-xs font-medium bg-[#161B20]",
      )}
      style={{ direction: "ltr" }}
    >
      {IconComponent && (
        <IconComponent
          className={cn(
            "size-6 mx-3",
            getTextColorByCode(notification.code, notification.type),
          )}
        />
      )}

      <span className={cn("z-10 inline-flex w-full flex-col gap-0.5 p-3 pl-0")}>
        <span className="text-sm font-bold capitalize text-light-1">
          {notification.additionalData && "way" in notification.additionalData
            ? notification.additionalData.way === "INCOMING"
              ? "Deposit"
              : "Withdraw"
            : NotificationCodeToTitle[notification.code]
              ? NotificationCodeToTitle[notification.code]
              : notification.type.toLowerCase()}
        </span>
        <span>{parseNotification(notification)}</span>
      </span>
    </div>
  );
};

export { NotificationCard };
