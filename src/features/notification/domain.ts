import { api } from "@/config/api";
import type { INotification } from "@/contexts/NotificationContext/types";
import type { APIResponse } from "@/types/api";

const getPaginatedNotifications = async (page: number) => {
  return (
    await api.get<APIResponse<INotification[]>>(
      `notification/paginated?page=${page}`,
    )
  ).data;
};

const markAsRead = async () => {
  return (await api.patch<APIResponse<null>>(`notification/mark-as-read`)).data;
};

export { getPaginatedNotifications, markAsRead };
