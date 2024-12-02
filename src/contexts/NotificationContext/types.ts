import type { Dispatch, SetStateAction } from "react";

import type { INotification } from "@/features/notification/types";

enum NotificationType {
  SUCCESS = "success",
  INFO = "info",
  ERROR = "error",
}

interface INotificationContextProps {
  notifications: INotification[];
  page: number;
  setPage: Dispatch<SetStateAction<number>>;
  setNotifications: Dispatch<SetStateAction<INotification[]>>;
  tabVisible: boolean;
  setTabVisible: Dispatch<SetStateAction<boolean>>;
}

export { type INotification, type INotificationContextProps, NotificationType };
