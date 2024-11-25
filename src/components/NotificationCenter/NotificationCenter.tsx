"use client";

import { Icons } from "@/constants/icons";
import { useNotificationContext } from "@/contexts/NotificationContext/NotificationContext";

import { NotificationCard } from "./NotificationCard/NotificationCard";

const NotificationCenter = () => {
  const { notifications, tabVisible, setTabVisible } = useNotificationContext();
  return (
    <>
      {tabVisible && (
        <div className="absolute right-4 top-20 flex h-72 w-96 flex-col gap-4 rounded-md bg-gray-main p-5 text-white">
          <div className="flex w-full justify-between">
            <div className="flex items-center gap-2 text-white">
              <Icons.Bell />
              <span className="font-bold">Notifications</span>
            </div>
            <div
              className="flex size-6 cursor-pointer items-center justify-center bg-gray-secondary"
              onClick={() => setTabVisible(false)}
            >
              <div className="flex size-3 items-center justify-center text-white/50">
                <Icons.Close />
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-2 overflow-y-scroll">
            {notifications.map((notification) => (
              <NotificationCard
                key={notification.id}
                notification={notification}
              />
            ))}
          </div>
        </div>
      )}
    </>
  );
};

export { NotificationCenter };
