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
        "relative flex h-full rounded-lg text-light-3 text-xs font-medium bg-[#161B20]",
      )}
      style={{ direction: "ltr" }}
    >
      <div className="relative flex w-[66px] min-w-[66px] grow aspect-square items-center justify-center overflow-hidden rounded-l-lg p-3">
        {IconComponent && (
          <IconComponent
            className={cn(
              "size-[18px]",
              getTextColorByCode(notification.code, notification.type),
            )}
          />
        )}
      </div>
      <div
        className={cn(
          "z-10 flex w-full flex-col gap-1.5 rounded-r bg-[#161B20] p-3 pl-0")}
      >
        <div className="text-sm font-bold capitalize text-light-1">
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

