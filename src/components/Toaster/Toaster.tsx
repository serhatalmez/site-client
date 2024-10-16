"use client";

import { useEffect, useState } from "react";

import toast, { Toaster as ToasterHot, ToastBar, resolveValue } from 'react-hot-toast';

import "@/components/Toaster/Toaster.scss";
import { Button } from "@/components/Button/Button";

const Toaster = () => {

  return (
    <ToasterHot
      position="bottom-right"
      containerClassName="notification-toaster"
      toastOptions={{
        duration: 10000,
      }}
    >
      {(t) => {
        const duration = t.duration || 5000;
        const type = t.type === "blank" ? "info" : t.type;
        let timerWidth = 100;

        if (t.duration) {
          const timePassed = Date.now() - t.createdAt;
          timerWidth = (timePassed / duration) * 10;
        }

        return (
          <div className="message-inner-container">
            <div
              className={`notification-overlay notification-message ${type}`}
            >
              <div
                className={`background-${type} notification-glowing`}
              ></div>

              <div className="message-content">
                <div className="message-header">
                  <div className={`icon background-${type}`}>
                    {type === "success" && (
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

                    {type === "info" && (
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

                    {type === "error" && (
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
                    <p className={`message-title ${type}`}>
                      {type.toUpperCase()}
                    </p>
                    <p className="message-body">{resolveValue(t.message, t)}</p>
                  </div>
                  <Button size="small" onClick={() => toast.dismiss(t.id)}>
                    X
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )

      }}
    </ToasterHot>

  );
};

export { Toaster };
