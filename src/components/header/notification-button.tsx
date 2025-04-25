import React from "react";

import { Button } from "@/components/ui/button";
import type { INotificationButtonProps } from "@/contexts/NotificationContext/types";
import { markAsRead } from "@/features/notification/domain";
import Notification from "@/icons/notification.svg";

export default function NotificationButton({
  setDropdownOpen,
  setNotifications,
  readCount,
}: INotificationButtonProps) {
  return (
    <Button
      variant="ghost"
      size="sm-icon"
      className="relative size-8 xl:size-9"
      onClick={async () => {
        setDropdownOpen((prev) => !prev);

        const { success } = await markAsRead();

        if (success) {
          setNotifications((prevNotifications) => {
            return prevNotifications.map((n) => ({
              ...n,
              isRead: true,
            }));
          });
        }
      }}
    >
      <Notification />
      {readCount > 0 && (
        <div className="absolute -right-1 -top-1 flex size-[1.2rem] items-center justify-center rounded bg-yellow-2 text-xs text-black">
          {readCount > 0 ? (readCount > 99 ? "99+" : readCount) : ""}
        </div>
      )}
    </Button>
  );
}
