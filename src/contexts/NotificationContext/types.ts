interface INotification {
  id: string;
  title: string;
  message: string;
  type: NotificationType;
  read: boolean;
  timestamp: number;
}

enum NotificationType {
  DEFAULT = "default",
  DEPOSIT = "deposit",
  WITHDRAW = "withdraw",
}

interface INotificationContextProps {
  notifications: INotification[];
  setNotifications: (notifications: INotification[]) => void;
  tabVisible: boolean;
  setTabVisible: (tabVisible: boolean) => void;
}

export { type INotification, type INotificationContextProps, NotificationType };
