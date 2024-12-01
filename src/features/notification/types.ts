interface INotification {
  id: string;
  createdAt: string;
  userId: string;
  content: string;
  isRead: boolean;
  type: "SUCCESS" | "INFO" | "ERROR";
}

export type { INotification };
