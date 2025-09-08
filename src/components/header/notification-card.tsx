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
        // idk why but any height set this component to full (dont change it to full since it brokes the icon component weird ahhh)
        "relative flex h-full rounded items-stretch text-light-3 text-xs font-medium bg-dark-2 border border-light-5",
        getBgColorByCode(notification.code),
      )}
      style={{ direction: "ltr" }}
    >
      <div className="relative flex w-[66px] min-w-[66px] grow items-center justify-center overflow-hidden rounded-l">
        {IconComponent && (
          <IconComponent
            className={cn(
              "size-[18px]",
              getTextColorByCode(notification.code, notification.type),
            )}
          />
        )}

        <Image
          src={"https://cdn.csgold.bet/assets/v2/halftone.webp"}
          alt="Polkadot"
          priority
          loading="eager"
          width={121}
          height={121}
          className="absolute -bottom-24 -left-14 z-10 min-w-36 rotate-[174deg] select-none opacity-40"
          draggable={false}
        />
      </div>
      <div
        className={cn(
          "z-10 flex w-full flex-col gap-1.5 rounded-r bg-dark-2 p-3 px-4",
          navbar && "bg-dark-1",
        )}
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
