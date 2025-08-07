import { Trans } from "@lingui/react";

import { LevelArea } from "@/components/level-area";
import {
  NOTIFICATION_CODE_TEXTS,
  ProviderCodeToName,
} from "@/features/notification/constants";
import type { NotificationInterface } from "@/features/notification/types";
import { NotificationCodeEnum } from "@/features/notification/types";
import Coin from "@/icons/coin.svg";
import { LevelToTier } from "@/utils/level-to-tier";

const parseNotification = (notification: NotificationInterface) => {
  if (notification.additionalData) {
    switch (notification.additionalData.type) {
      case NotificationCodeEnum.PAYMENT_IN_PROGRESS: {
        const provider =
          notification.additionalData.provider &&
          ProviderCodeToName[notification.additionalData.provider || ""];
        const way =
          notification.additionalData.way === "INCOMING"
            ? "deposit"
            : "withdrawal";
        const amount = notification.additionalData.amount;
        return (
          <Trans
            id="notification.payment.in.progress"
            message="Your {provider}{way}{amount, select, 0 {} other { of <0/><1>{amount}</1>}} is in progress."
            values={{
              provider: provider ? provider + " " : "",
              way,
              amount,
            }}
            components={[
              <Coin />,
              <span className="text-sm font-semibold text-light-1" />,
            ]}
          />
        );
      }
      case NotificationCodeEnum.PAYMENT_SUCCESSFUL: {
        const provider =
          notification.additionalData.provider &&
          ProviderCodeToName[notification.additionalData.provider || ""];
        const way =
          notification.additionalData.way === "INCOMING"
            ? "deposit"
            : "withdrawal";
        const amount = notification.additionalData.amount;
        return (
          <Trans
            id="notification.payment.successful"
            message="Your {provider}{way}{amount, select, 0 {} other { of <0/><1>{amount}</1>}} has been credited."
            values={{
              provider: provider ? provider + " " : "",
              way,
              amount,
            }}
            components={[
              <Coin />,
              <span className="text-sm font-semibold text-light-1" />,
            ]}
          />
        );
      }
      case NotificationCodeEnum.PAYMENT_FAILED: {
        const provider =
          notification.additionalData.provider &&
          ProviderCodeToName[notification.additionalData.provider || ""];
        const way =
          notification.additionalData.way === "INCOMING"
            ? "deposit"
            : "withdrawal";
        const amount = notification.additionalData.amount;
        return (
          <Trans
            id="notification.payment.failed"
            message="Your {provider}{way}{amount, select, 0 {} other { of <0/><1>{amount}</1>}} has failed."
            values={{
              provider: provider ? provider + " " : "",
              way,
              amount,
            }}
            components={[
              <Coin />,
              <span className="text-sm font-semibold text-light-1" />,
            ]}
          />
        );
      }
      case NotificationCodeEnum.PAYMENT_MANUAL_APPROVAL_PENDING: {
        const provider =
          notification.additionalData.provider &&
          ProviderCodeToName[notification.additionalData.provider || ""];
        const way =
          notification.additionalData.way === "INCOMING"
            ? "deposit"
            : "withdrawal";
        const amount = notification.additionalData.amount;
        return (
          <Trans
            id="notification.payment.manual.approval.pending"
            message="Your {provider}{way}{amount, select, 0 {} other { of <0/><1>{amount}</1>}} is pending manual approval."
            values={{
              provider: provider ? provider + " " : "",
              way,
              amount,
            }}
            components={[
              <Coin />,
              <span className="text-sm font-semibold text-light-1" />,
            ]}
          />
        );
      }
      case NotificationCodeEnum.LEADERBOARD_REWARD: {
        const amount = notification.additionalData.amount;
        const place = notification.additionalData.place;
        return (
          <Trans
            id="notification.leaderboard.reward"
            message="You have received <0/><1>{amount}</1> for placing #{place} in the weekly leaderboard"
            values={{
              amount,
              place,
            }}
            components={[
              <Coin />,
              <span className="text-sm font-semibold text-light-1" />,
            ]}
          />
        );
      }
      case NotificationCodeEnum.RAFFLE_REWARD: {
        const amount = notification.additionalData.amount;
        return (
          <Trans
            id="notification.raffle.reward"
            message="You have received <0/><1>{amount}</1> for participating in the raffle"
            values={{
              amount,
            }}
            components={[
              <Coin />,
              <span className="text-sm font-semibold text-light-1" />,
            ]}
          />
        );
      }
      case NotificationCodeEnum.PROMOCODE: {
        const amount = notification.additionalData.amount;
        return (
          <Trans
            id="notification.promocode"
            message="You have received a promo code worth <0/><1>{amount}</1>"
            values={{
              amount,
            }}
            components={[
              <Coin />,
              <span className="text-sm font-semibold text-light-1" />,
            ]}
          />
        );
      }
      case NotificationCodeEnum.STAFF_CREDIT: {
        const amount = notification.additionalData.amount;
        return (
          <Trans
            id="notification.staff.credit"
            message="You have received staff credit worth <0/><1>{amount}</1>"
            values={{
              amount,
            }}
            components={[
              <Coin />,
              <span className="text-sm font-semibold text-light-1" />,
            ]}
          />
        );
      }
      case NotificationCodeEnum.TIP_RECEIVED: {
        const amount = notification.additionalData.amount;
        const username = notification.additionalData.username;
        return (
          <Trans
            id="notification.tip.received"
            message="You have received a <0/><1>{amount}</1> tip from {username}"
            values={{
              amount,
              username,
            }}
            components={[
              <Coin />,
              <span className="text-sm font-semibold text-light-1" />,
            ]}
          />
        );
      }
      case NotificationCodeEnum.TIP_SENT: {
        const amount = notification.additionalData.amount;
        const username = notification.additionalData.username;
        return (
          <Trans
            id="notification.tip.sent"
            message="You have sent <0/><1>{amount}</1> as a tip to {username}"
            values={{
              amount,
              username,
            }}
            components={[
              <Coin />,
              <span className="text-sm font-semibold text-light-1" />,
            ]}
          />
        );
      }
      case NotificationCodeEnum.LEVEL_UNLOCKED: {
        const level = notification.additionalData.level;
        return (
          <Trans
            id="notification.level.unlocked"
            message="You've just reached level <0/>"
            values={{}}
            components={[
              <LevelArea
                level={level}
                size="sm"
                rank={LevelToTier(level)}
                useRank
              />,
            ]}
          />
        );
      }
    }
  } else {
    return (
      <Trans
        id={`notification.${notification.code}`}
        message={NOTIFICATION_CODE_TEXTS[notification.code]}
        values={{}}
      />
    );
  }
};

export default parseNotification;
