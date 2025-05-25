import { api } from "@/config/api";
import type { APIResponse } from "@/types/api";

import type { NotificationInterface } from "./types";

const getPaginatedNotifications = async (page: number) => {
  return (
    await api.get<APIResponse<NotificationInterface[]>>(
      `notification/paginated?page=${page}`,
    )
  ).data;
};

const markAsRead = async () => {
  return (await api.patch<APIResponse<null>>(`notification/mark-as-read`)).data;
};

export { getPaginatedNotifications, markAsRead };
