import type { NotificationAdditionalDataType } from "@/features/notification/types";
import { NotificationCodeEnum } from "@/features/notification/types";

const parseNotification = (additionalData: NotificationAdditionalDataType) => {
  switch (additionalData.type) {
    case NotificationCodeEnum.PAYMENT_IN_PROGRESS:
      return <></>;
  }
};
