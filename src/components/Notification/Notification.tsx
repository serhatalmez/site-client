"use client";

import { useNotificationContext } from "@/contexts/NotificationContext";

import "@/components/Notification/Notification.scss";
import { Button } from "../Button";
import { useEffect, useState } from "react";
import type { Notification } from "@/contexts/NotificationContext/types";

const Notification = () => {
  const { clearNotification, notifications } = useNotificationContext();

  const SingleNotification = ({ notification }: { notification: Notification }) => {
    const [timerWidth, setTimerWidth] = useState<number>(0);

    useEffect(() => {
      const updateTimer = () => {
        if (notification.expiresAtMs && notification.timeoutMs) {
          const currentTime = Date.now();

          let diff = notification.expiresAtMs - currentTime;
          if (diff < 0) diff = 0;

          setTimerWidth(
            parseFloat(((diff / notification.timeoutMs) * 100).toFixed(2))
          );

          if (diff <= 0) {
            setTimerWidth(0);
          }

          requestAnimationFrame(updateTimer);
        }
      };

      updateTimer();
    }, [notification]);

    return (
      notification.message && (
        <div className="message-inner-container">
          <div
            className={`notification-overlay notification-message ${notification.type}`}
          >
            {notification.expiresAtMs && (
              <div className="notification-timer-progress">
                <div
                  className={`background-${notification.type}`}
                  style={{ width: `${timerWidth}%` }}
                ></div>
              </div>
            )}
            <div
              className={`background-${notification.type} notification-glowing`}
            ></div>

            <div className="message-content">
              <div className="message-header">
                <div className={`icon background-${notification.type}`}>
                  {notification.type === "success" && (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="10"
                      height="8"
                      viewBox="0 0 10 8"
                      fill="none"
                    >
                      <path
                        d="M1.91992 4.25L3.91992 6.25L8.41992 1.75"
                        stroke="black"
                      />
                    </svg>
                  )}

                  {notification.type === "info" && (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="3"
                      height="10"
                      viewBox="0 0 3 10"
                      fill="none"
                    >
                      <path
                        d="M1.16492 8.13V4.63M1.16492 1.13H1.17492"
                        stroke="black"
                      />
                    </svg>
                  )}

                  {notification.type === "error" && (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="8"
                      height="8"
                      viewBox="0 0 8 8"
                      fill="none"
                    >
                      <path
                        d="M1.66992 1.92139L6.6699 6.92139M6.6699 1.92139L1.66992 6.92139"
                        stroke="black"
                      />
                    </svg>
                  )}
                </div>

                <div className="message-text ">
                  <p className={`message-title ${notification.type}`}>
                    {notification.type.toUpperCase()}
                  </p>
                  <p className="message-body">{notification.message}</p>
                </div>
                <Button size="small" onClick={() => clearNotification(notification)}>
                  X
                </Button>
              </div>
            </div>
          </div>
        </div>
      ));
  };

  return (
    <div className="message-container">
      {notifications.map((notification) => (
        <SingleNotification key={notification.message} notification={notification} />
      ))}
    </div>
  )
};

export { Notification };
