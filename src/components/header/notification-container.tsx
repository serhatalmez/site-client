import React, { useEffect, useRef, useState } from "react";

import { getPaginatedNotifications } from "@/features/notification/domain";
import type { NotificationInterface } from "@/features/notification/types";
import { useSocket } from "@/hooks/useSocket";

import NotificationButton from "./notification-button";
import { NotificationDropDown } from "./notification-dropdown";

export default function NotificationContainer() {
  const [notifications, setNotifications] = useState<NotificationInterface[]>(
    [],
  );
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const [hasMoreNotifications, setHasMoreNotifications] = useState(true);
  const [emptyRequestsCount, setEmptyRequestsCount] = useState(0);
  const [page, setPage] = useState<number>(0);
  const readCount = notifications.filter((n) => !n.isRead).length;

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

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div ref={dropdownRef} className="relative z-[10000] max-lg:hidden">
      <NotificationButton
        setDropdownOpen={setDropdownOpen}
        setNotifications={setNotifications}
        readCount={readCount}
      />
      <NotificationDropDown
        notifications={notifications}
        dropDownOpen={dropdownOpen}
        setPage={setPage}
        onClose={() => setDropdownOpen(false)}
      />
    </div>
  );
}
