import { Trans } from "@lingui/react/macro";

import { LevelArea } from "@/components/level-area";
import {
  NOTIFICATION_CODE_TEXTS,
  ProviderCodeToName,
} from "@/features/notification/constants";
import type { NotificationInterface } from "@/features/notification/types";
import { NotificationCodeEnum } from "@/features/notification/types";
import Coin from "@/icons/coin.svg";
import { commafy } from "@/utils/commafy";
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
          <div>
            <Trans id="notification.payment_in_progress">
              Your {provider ? provider + " " : ""}
              {way}
              {amount > 0 ? " of " : ""} is in progress.
            </Trans>
            {amount > 0 && (
              <>
                <Coin className="mb-0.5 ml-1 inline size-3" />
                <span className="mx-1 text-xs font-semibold text-light-1">
                  {commafy(amount)}
                </span>
              </>
            )}
          </div>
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
          <div>
            <Trans id="notification.payment_successful">
              Your {provider ? provider + " " : ""}
              {way}
              {amount > 0 ? " of " : ""} has been credited.
            </Trans>
            {amount > 0 && (
              <>
                <Coin className="mb-0.5 ml-1 inline size-3" />
                <span className="mx-1 text-xs font-semibold text-light-1">
                  {commafy(amount)}
                </span>
              </>
            )}
          </div>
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
          <div>
            <Trans id="notification.payment_failed">
              Your {provider ? provider + " " : ""}
              {way}
              {amount > 0 ? " of " : ""} has failed.
            </Trans>
            {amount > 0 && (
              <>
                <Coin className="mb-0.5 ml-1 inline size-3" />
                <span className="mx-1 text-xs font-semibold text-light-1">
                  {commafy(amount)}
                </span>
              </>
            )}
          </div>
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
          <div>
            <Trans id="notification.payment_manual_approval_pending">
              Your {provider ? provider + " " : ""}
              {way}
              {amount > 0 ? " of " : ""} is pending manual approval.
            </Trans>
            {amount > 0 && (
              <>
                <Coin className="mb-0.5 ml-1 inline size-3" />
                <span className="mx-1 text-xs font-semibold text-light-1">
                  {commafy(amount)}
                </span>
              </>
            )}
          </div>
        );
      }
      case NotificationCodeEnum.LEADERBOARD_REWARD: {
        const amount = notification.additionalData.amount;
        const place = notification.additionalData.place;
        return (
          <div>
            <Trans id="notification.leaderboard_reward">
              You have received{" "}
            </Trans>
            <Coin className="mb-0.5 ml-1 inline size-3" />
            <span className="mx-1 text-xs font-semibold text-light-1">
              {commafy(amount)}
            </span>
            <Trans id="notification.leaderboard_reward_suffix">
              {" "}
              for placing #{place} in the weekly leaderboard
            </Trans>
          </div>
        );
      }
      case NotificationCodeEnum.RAFFLE_REWARD: {
        const amount = notification.additionalData.amount;
        return (
          <div>
            <Trans id="notification.raffle_reward">You have received </Trans>
            <Coin className="mb-0.5 ml-1 inline size-3" />
            <span className="mx-1 text-xs font-semibold text-light-1">
              {commafy(amount)}
            </span>
            <Trans id="notification.raffle_reward_suffix">
              {" "}
              for participating in the raffle
            </Trans>
          </div>
        );
      }
      case NotificationCodeEnum.PROMOCODE: {
        const amount = notification.additionalData.amount;
        return (
          <div>
            <Trans id="notification.promocode">
              You have received a promo code worth{" "}
            </Trans>
            <Coin className="mb-0.5 ml-1 inline size-3" />
            <span className="mx-1 text-xs font-semibold text-light-1">
              {commafy(amount)}
            </span>
          </div>
        );
      }
      case NotificationCodeEnum.STAFF_CREDIT: {
        const amount = notification.additionalData.amount;
        return (
          <div>
            <Trans id="notification.staff_credit">
              You have received staff credit worth{" "}
            </Trans>
            <Coin className="mb-0.5 ml-1 inline size-3" />
            <span className="mx-1 text-xs font-semibold text-light-1">
              {commafy(amount)}
            </span>
          </div>
        );
      }
      case NotificationCodeEnum.TIP_RECEIVED: {
        const amount = notification.additionalData.amount;
        const username = notification.additionalData.username;
        return (
          <div>
            <Trans id="notification.tip_received">You have received a </Trans>
            <Coin className="mb-0.5 ml-1 inline size-3" />
            <span className="mx-1 text-xs font-semibold text-light-1">
              {commafy(amount)}
            </span>
            <Trans id="notification.tip_received_suffix">
              {" "}
              tip from {username}
            </Trans>
          </div>
        );
      }
      case NotificationCodeEnum.TIP_SENT: {
        const amount = notification.additionalData.amount;
        const username = notification.additionalData.username;
        return (
          <div>
            <Trans id="notification.tip_sent">You have sent </Trans>
            <Coin className="mb-0.5 ml-1 inline size-3" />
            <span className="mx-1 text-xs font-semibold text-light-1">
              {commafy(amount)}
            </span>{" "}
            <Trans id="notification.tip_sent_suffix">
              {" "}
              as a tip to {username}
            </Trans>
          </div>
        );
      }
      case NotificationCodeEnum.LEVEL_UNLOCKED: {
        const level = notification.additionalData.level;
        return (
          <div className="flex items-center gap-1 text-xs font-medium text-light-3">
            <Trans id="notification.level_unlocked">
              You`&apos;`ve just reached level{" "}
            </Trans>
            <LevelArea
              level={level}
              size="sm"
              rank={LevelToTier(level)}
              showLevel
            />
          </div>
        );
      }
    }
  } else {
    return (
      <Trans id={`notification.${notification.code}`}>
        {NOTIFICATION_CODE_TEXTS[notification.code]}
      </Trans>
    );
  }
};

export default parseNotification;
