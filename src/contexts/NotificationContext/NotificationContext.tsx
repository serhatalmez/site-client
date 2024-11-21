/* eslint-disable react-hooks/exhaustive-deps */

"use client";

import { createContext, useContext, useEffect, useState } from "react";

import type {
  INotification,
  INotificationContextProps,
} from "@/contexts/NotificationContext/types";

const NotificationContext = createContext<INotificationContextProps | null>(
  null,
);

const NotificationContextProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [notifications, setNotifications] = useState<INotification[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      // Fetch data from the server
      // Add example data
      setNotifications([
        {
          id: "1",
          message: "This is a success message",
          type: "success",
          read: false,
          timestamp: Date.now(),
        },
        {
          id: "2",
          message: "This is an error message",
          type: "error",
          read: false,
          timestamp: Date.now(),
        },
        {
          id: "3",
          message: "This is a warning message",
          type: "warning",
          read: false,
          timestamp: Date.now(),
        },
        {
          id: "4",
          message: "This is an info message",
          type: "info",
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
