interface SetNotification {
  message: string | null;
  type: "success" | "info" | "error";
  timeoutMs?: number;
}

interface Notification extends SetNotification {
  expiresAtMs?: number;
}

interface INotificationContextProps {
  notification: Notification;
  setNewNotification: (notification: SetNotification) => void;
  clearNotification: () => void;
}

export type { INotificationContextProps, SetNotification, Notification };
