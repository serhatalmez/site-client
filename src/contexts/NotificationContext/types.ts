import type { Dispatch, SetStateAction } from "react";

import type { INotification } from "@/features/notification/types";

enum NotificationType {
  SUCCESS = "success",
  INFO = "info",
  ERROR = "error",
}

interface INotificationButtonProps {
  setDropdownOpen: Dispatch<SetStateAction<boolean>>;
  setNotifications: Dispatch<SetStateAction<INotification[]>>;
  readCount: number;
}

interface INotificationDropDownProps {
  notifications: INotification[];
  dropDownOpen: boolean;
  setPage: Dispatch<SetStateAction<number>>;
  className?: string;
}

interface INotificationContextProps {
  notifications: INotification[];
  page: number;
  setPage: Dispatch<SetStateAction<number>>;
  setNotifications: Dispatch<SetStateAction<INotification[]>>;
  tabVisible: boolean;
  setTabVisible: Dispatch<SetStateAction<boolean>>;
}

export {
  type INotification,
  type INotificationButtonProps,
  type INotificationContextProps,
  type INotificationDropDownProps,
  NotificationType,
};
