interface INotification {
  id: string;
  message: string;
  type: "error" | "success" | "warning" | "info";
  read: boolean;
  timestamp: number;
}

interface INotificationContextProps {
  notifications: INotification[];
}

export type { INotification, INotificationContextProps };
