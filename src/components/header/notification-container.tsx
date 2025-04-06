import React, { useEffect, useState } from "react";

import { type INotification } from "@/contexts/NotificationContext/types";
import { getPaginatedNotifications } from "@/features/notification/domain";
import { useSocket } from "@/hooks/useSocket";

import NotificationButton from "./notification-button";
import { NotificationDropDown } from "./notification-dropdown";

export default function NotificationContainer() {
  const [notifications, setNotifications] = useState<INotification[]>([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const [hasMoreNotifications, setHasMoreNotifications] = useState(true);
  const [emptyRequestsCount, setEmptyRequestsCount] = useState(0);
  const [page, setPage] = useState<number>(0);
  const readCount = notifications.filter((n) => !n.isRead).length;

  const fetchNotifications = async (pageNum: number) => {
    if (!hasMoreNotifications) return;

    // setIsLoading(true);

    const { success, data } = await getPaginatedNotifications(pageNum);

    if (success) {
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

    // setIsLoading(false);
  };

  useEffect(() => {
    const pageNum = page;
    fetchNotifications(pageNum);
  }, [page]);

  const handleNewNotification = (notification: INotification) => {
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
    <div className="z-[10000]">
      <NotificationButton
        setDropdownOpen={setDropdownOpen}
        setNotifications={setNotifications}
        readCount={readCount}
      />
      <NotificationDropDown
        notifications={notifications}
        dropDownOpen={dropdownOpen}
        setPage={setPage}
      />
    </div>
  );
}
