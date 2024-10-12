"use client";

import { createContext, useContext, useEffect, useState } from "react";

import {
  INotificationContextProps,
  Notification,
  SetNotification,
} from "@/contexts/NotificationContext/types";

const NotificationContext = createContext<INotificationContextProps>({
  notification: { message: null, type: "success" },
  setNewNotification: () => {},
  clearNotification: () => {},
});

const NotificationContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [notification, setNotification] = useState<Notification>({
    message: null,
    type: "success",
    timeoutMs: 3000,
  });

  useEffect(() => {
    if (notification.message && notification.timeoutMs) {
      setTimeout(() => {
        clearNotification();
      }, notification.timeoutMs);
    }
  }, [notification]);

  const setNewNotification = (notification: SetNotification) => {
    setNotification({
      ...notification,
      expiresAtMs: notification.timeoutMs
        ? Date.now() + notification.timeoutMs
        : undefined,
    });
  };

  const clearNotification = () => {
    setNotification({ message: null, type: "success" });
  };

  return (
    <NotificationContext.Provider
      value={{
        notification,
        setNewNotification,
        clearNotification,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

const useNotificationContext = () => {
  return useContext(NotificationContext) as Required<INotificationContextProps>;
};

export {
  NotificationContext,
  NotificationContextProvider,
  useNotificationContext,
};
