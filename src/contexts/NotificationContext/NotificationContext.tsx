/* eslint-disable react-hooks/exhaustive-deps */

"use client";

import { createContext, useContext, useEffect, useState } from "react";

import {
  type INotification,
  type INotificationContextProps,
  NotificationType,
} from "@/contexts/NotificationContext/types";

const NotificationContext = createContext<INotificationContextProps | null>(
  null,
);

const NotificationContextProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [notifications, setNotifications] = useState<INotification[]>([]);
  const [tabVisible, setTabVisible] = useState(false);
  useEffect(() => {
    const fetchData = async () => {
      // Fetch data from the server
      // Add example data
      setNotifications([
        {
          id: "1",
          title: "Default Notification",
          message: "This is a unread default message",
          type: NotificationType.DEFAULT,
          read: false,
          timestamp: Date.now(),
        },
      ]);
    };

    fetchData();
  }, []);

  return (
    <NotificationContext.Provider
      value={{
        notifications,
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
