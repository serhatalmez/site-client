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
      case NotificationCodeEnum.PAYMENT_IN_PROGRESS:
        return (
          <div className="flex flex-wrap items-center gap-1 text-sm font-medium text-light-2">
            <span>
              Your{" "}
              {notification.additionalData.provider && (
                <>
                  {
                    ProviderCodeToName[
                      notification.additionalData.provider || ""
                    ]
                  }{" "}
                </>
              )}
              {notification.additionalData.way === "INCOMING"
                ? "deposit"
                : "withdrawal"}{" "}
            </span>
            {notification.additionalData.amount > 0 && (
              <>
                <span>of</span>
                <div className="flex items-center gap-1">
                  <Coin />
                  <span className="text-sm font-semibold text-light-1">
                    {notification.additionalData.amount}
                  </span>
                </div>
              </>
            )}
            <span>is</span>
            <span>in</span>
            <span>progress.</span>
          </div>
        );
      case NotificationCodeEnum.PAYMENT_SUCCESSFUL:
        return (
          <div className="flex flex-wrap items-center gap-1 text-sm font-medium text-light-2">
            <span>
              Your{" "}
              {notification.additionalData.provider && (
                <>
                  {
                    ProviderCodeToName[
                      notification.additionalData.provider || ""
                    ]
                  }{" "}
                </>
              )}
              {notification.additionalData.way === "INCOMING"
                ? "deposit"
                : "withdrawal"}{" "}
            </span>
            {notification.additionalData.amount > 0 && (
              <>
                <span>of</span>
                <div className="flex items-center gap-1">
                  <Coin />
                  <span className="text-sm font-semibold text-light-1">
                    {notification.additionalData.amount}
                  </span>
                </div>
              </>
            )}
            <span>has</span>
            <span>been</span>
            <span>credited.</span>
          </div>
        );
      case NotificationCodeEnum.PAYMENT_FAILED:
        return (
          <div className="flex flex-wrap items-center gap-1 text-sm font-medium text-light-2">
            <span>
              Your{" "}
              {notification.additionalData.provider && (
                <>
                  {
                    ProviderCodeToName[
                      notification.additionalData.provider || ""
                    ]
                  }{" "}
                </>
              )}
              {notification.additionalData.way === "INCOMING"
                ? "deposit"
                : "withdrawal"}{" "}
            </span>
            {notification.additionalData.amount > 0 && (
              <>
                <span>of</span>
                <div className="flex items-center gap-1">
                  <Coin />
                  <span className="text-sm font-semibold text-light-1">
                    {notification.additionalData.amount}
                  </span>
                </div>
              </>
            )}
            <span>has</span>
            <span>failed.</span>
          </div>
        );
      case NotificationCodeEnum.PAYMENT_MANUAL_APPROVAL_PENDING:
        return (
          <div className="flex flex-wrap items-center gap-1 text-sm font-medium text-light-2">
            <span>
              Your{" "}
              {notification.additionalData.provider && (
                <>
                  {
                    ProviderCodeToName[
                      notification.additionalData.provider || ""
                    ]
                  }{" "}
                </>
              )}
              {notification.additionalData.way === "INCOMING"
                ? "deposit"
                : "withdrawal"}{" "}
            </span>
            {notification.additionalData.amount > 0 && (
              <>
                <span>of</span>
                <div className="flex items-center gap-1">
                  <Coin />
                  <span className="text-sm font-semibold text-light-1">
                    {notification.additionalData.amount}
                  </span>
                </div>
              </>
            )}
            <span>is</span>
            <span>pending</span>
            <span>manual</span>
            <span>approval.</span>
          </div>
        );
      case NotificationCodeEnum.LEADERBOARD_REWARD:
        return (
          <div className="flex flex-wrap items-center gap-1 text-sm font-medium text-light-2">
            <span>You have received</span>
            <div className="flex items-center gap-1">
              <Coin />
              <span className="text-sm font-semibold text-light-1">
                {notification.additionalData.amount}
              </span>
            </div>
            <span>for</span>
            <span>placing</span>
            <span>#{notification.additionalData.place}</span>
            <span>in the</span>
            <span>weekly</span>
            <span>leaderboard</span>
          </div>
        );
      case NotificationCodeEnum.RAFFLE_REWARD:
        return (
          <div className="flex flex-wrap items-center gap-1 text-sm font-medium text-light-2">
            <span>You have received</span>
            <div className="flex items-center gap-1">
              <Coin />
              <span className="text-sm font-semibold text-light-1">
                {notification.additionalData.amount}
              </span>
            </div>
            <span>for</span>
            <span>participating</span>
            <span>in the</span>
            <span>raffle</span>
          </div>
        );
      case NotificationCodeEnum.PROMOCODE:
        return (
          <div className="flex flex-wrap items-center gap-1 text-sm font-medium text-light-2">
            <span>You have received</span>
            <span>a promo code</span>
            <span>worth</span>
            <div className="flex items-center gap-1">
              <Coin />
              <span className="text-sm font-semibold text-light-1">
                {notification.additionalData.amount}
              </span>
            </div>
          </div>
        );
      case NotificationCodeEnum.STAFF_CREDIT:
        return (
          <div className="flex flex-wrap items-center gap-1 text-sm font-medium text-light-2">
            <span>You have received</span>
            <span>staff credit</span>
            <span>worth</span>
            <div className="flex items-center gap-1">
              <Coin />
              <span className="text-sm font-semibold text-light-1">
                {notification.additionalData.amount}
              </span>
            </div>
          </div>
        );
      case NotificationCodeEnum.TIP_RECEIVED:
        return (
          <div className="flex flex-wrap items-center gap-1 text-sm font-medium text-light-2">
            <span>You have received</span>
            <span>a</span>
            <div className="flex items-center gap-1">
              <Coin />
              <span className="text-sm font-semibold text-light-1">
                {notification.additionalData.amount}
              </span>
            </div>
            <span>tip</span>
            <span>from</span>
            <span>{notification.additionalData.username}</span>
          </div>
        );
      case NotificationCodeEnum.TIP_SENT:
        return (
          <div className="flex flex-wrap items-center gap-1 text-sm font-medium text-light-2">
            <span>You have sent</span>
            <div className="flex items-center gap-1">
              <Coin />
              <span className="text-sm font-semibold text-light-1">
                {notification.additionalData.amount}
              </span>
            </div>
            <span>as a tip</span>
            <span>to</span>
            <span>{notification.additionalData.username}</span>
          </div>
        );
      case NotificationCodeEnum.LEVEL_UNLOCKED:
        return (
          <div className="flex flex-wrap items-center gap-1 text-sm font-medium text-light-2">
            <span>You&apos;ve just reached level</span>
            <LevelArea
              level={notification.additionalData.level}
              size="sm"
              rank={LevelToTier(notification.additionalData.level)}
              useRank
            />
          </div>
        );
    }
  } else {
    return (
      <div className="text-sm font-medium text-light-2">
        {NOTIFICATION_CODE_TEXTS[notification.code]}
      </div>
    );
  }
};

export default parseNotification;
