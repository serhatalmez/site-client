/* eslint-disable react-hooks/exhaustive-deps */

"use client";

import { createContext, useContext, useEffect, useState } from "react";

import {
  type INotification,
  type INotificationContextProps,
} from "@/contexts/NotificationContext/types";
import { getPaginatedNotifications } from "@/features/notification/domain";

import { useSocketContext } from "../SocketContext";

const NotificationContext = createContext<INotificationContextProps | null>(
  null,
);

const NotificationContextProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { socket } = useSocketContext();
  const [notifications, setNotifications] = useState<INotification[]>([]);
  const [tabVisible, setTabVisible] = useState(false);
  const [page, setPage] = useState(0);
  const [emptyRequestsCount, setEmptyRequestsCount] = useState(0);
  const [hasMoreNotifications, setHasMoreNotifications] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const fetchNotifications = async () => {
    if (isLoading || !hasMoreNotifications) return;

    setIsLoading(true);

    const { success, data } = await getPaginatedNotifications(page);

    if (success) {
      if (data.length > 0) {
        setNotifications((prev) => (page === 1 ? data : [...prev, ...data]));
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

    setIsLoading(false);
  };

  useEffect(() => {
    fetchNotifications();
  }, [page]);

  useEffect(() => {
    const handleNewNotification = (notification: INotification) => {
      setNotifications((prevNotifications) => [
        ...prevNotifications,
        notification,
      ]);
    };

    socket.on("user:notify:newNotification", handleNewNotification);

    return () => {
      socket.off("user:notify:newNotification", handleNewNotification);
    };
  }, [socket]);

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        page,
        setPage,
        setNotifications,
        tabVisible,
        setTabVisible,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

const useNotificationContext = () => {
  const context = useContext(NotificationContext);

  if (!context) {
    throw new Error(
      "useNotificationContext must be used within a NotificationContextProvider",
    );
  }

  return context;
};

export {
  NotificationContext,
  NotificationContextProvider,
  useNotificationContext,
};
