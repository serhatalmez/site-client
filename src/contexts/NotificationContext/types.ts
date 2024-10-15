interface SetNotification {
  message: string | null;
  type: "success" | "info" | "error";
  timeoutMs?: number;
}

interface Notification extends SetNotification {
  expiresAtMs: number;
}

interface INotificationContextProps {
  notifications: Notification[];
  setNewNotification: (notification: SetNotification) => void;
  clearNotification: (notification?: Notification) => void;
}

export type { INotificationContextProps, SetNotification, Notification };
