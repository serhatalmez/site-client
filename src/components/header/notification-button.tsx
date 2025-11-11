import React from "react";

import { Button } from "@/components/ui/button";
import { markAsRead } from "@/features/notification/domain";
import type { NotificationInterface } from "@/features/notification/types";
import Notification from "@/icons/notification.svg";

interface NotificationButtonProps {
  setDropdownOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setNotifications: React.Dispatch<
    React.SetStateAction<NotificationInterface[]>
  >;
  readCount: number;
}

export default function NotificationButton({
  setDropdownOpen,
  setNotifications,
  readCount,
}: NotificationButtonProps) {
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
        <div className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-yellow-2 text-[10px] text-black">
          {readCount > 0 ? (readCount > 99 ? "99+" : readCount) : ""}
        </div>
      )}
    </Button>
  );
}
