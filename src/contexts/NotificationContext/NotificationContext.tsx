"use client";

import { createContext, use, useContext, useEffect, useState } from "react";

import {
  INotificationContextProps,
  Notification,
  SetNotification,
} from "@/contexts/NotificationContext/types";

import { useSocketContext } from "../SocketContext";

const NotificationContext = createContext<INotificationContextProps>({
  notifications: [],
  setNewNotification: () => { },
  clearNotification: () => { },
});

const NotificationContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const { socket } = useSocketContext();
  useEffect(() => {
    notifications.forEach((notification) => {
      if (notification.message && notification.timeoutMs) {
        setTimeout(() => {
          clearNotification(notification);
        }, notification.timeoutMs);
      }
    });
  }, [notifications]);

  useEffect(() => {
    socket.on("system:notifications:send", setNewNotification);

    setNewNotification({
      message: "Welcome to the site!",
      type: "info",
      timeoutMs: 5000,
    });

    setNewNotification({
      message: "Welcome to the site2!",
      type: "info",
      timeoutMs: 10000,
    });

    setNewNotification({
      message: "Welcome to the site3!",
      type: "info",
      timeoutMs: 15000,
    });
  }, []);

  const setNewNotification = (notification: SetNotification) => {
    setNotifications((notifications) => [...notifications, {
      ...notification,
      expiresAtMs: Date.now() + (notification.timeoutMs || 0),
    }]);
  };

  const clearNotification = (notification?: Notification) => {
    if (notification) {
      setNotifications(notifications.filter((n) => n !== notification));
    } else {
      setNotifications([]);
    }
  }

  useEffect(() => {
    console.log(notifications);
  }, [notifications]);

  return (
    <NotificationContext.Provider
      value={{
        notifications,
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
