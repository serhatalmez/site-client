import React, { useEffect, useState } from "react";

import { getPaginatedNotifications } from "@/features/notification/domain";
import type { NotificationInterface } from "@/features/notification/types";
import { useSocket } from "@/hooks/useSocket";

import { NotificationDropDown } from "../header/notification-dropdown";

const NavbarNotificationCenter = () => {
  const [notifications, setNotifications] = useState<NotificationInterface[]>(
    [],
  );

  const [hasMoreNotifications, setHasMoreNotifications] = useState(true);
  const [emptyRequestsCount, setEmptyRequestsCount] = useState(0);
  const [page, setPage] = useState<number>(0);

  const fetchNotifications = async (pageNum: number) => {
    if (!hasMoreNotifications) return;

    const { success, data } = await getPaginatedNotifications(pageNum);

    if (success && data) {
      if (data.length > 0) {
        setNotifications((prev) => (pageNum === 0 ? data : [...data, ...prev]));
        setEmptyRequestsCount(0);
        setHasMoreNotifications(true);
      } else {
        const newEmptyCount = emptyRequestsCount + 1;
        setEmptyRequestsCount(newEmptyCount);
        if (newEmptyCount >= 3) {
          setHasMoreNotifications(false);
        }
      }
    }
  };

  useEffect(() => {
    const pageNum = page;
    fetchNotifications(pageNum);
  }, [page]);

  const handleNewNotification = (notification: NotificationInterface) => {
    setNotifications((prevNotifications) => [
      notification,
      ...prevNotifications,
    ]);
  };

  useSocket({
    event: "user:notify:newNotification",
    handler: handleNewNotification,
  });

  return (
    <div className="fixed bottom-16 left-0 flex h-80 w-full items-center justify-center gap-2 rounded-t border-t border-dark-1 bg-dark-2 lg:hidden">
      <NotificationDropDown
        notifications={notifications}
        dropDownOpen={true}
        setPage={setPage}
        className="popup-notification-center"
      />
    </div>
  );
};

export { NavbarNotificationCenter };
