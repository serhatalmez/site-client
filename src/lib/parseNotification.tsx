import type { NotificationAdditionalDataType } from "@/features/notification/types";
import { NotificationCodeEnum } from "@/features/notification/types";
import Coin from "@/icons/coin.svg";

const parseNotification = (additionalData: NotificationAdditionalDataType) => {
  switch (additionalData.type) {
    case NotificationCodeEnum.PAYMENT_IN_PROGRESS:
      return (
        <div className="flex items-center gap-2">
          <span>Your payment worth</span>
          <div className="flex items-center gap-1">
            <Coin />
            <span className="text-sm font-semibold text-light-3">
              {additionalData.amount} coins
            </span>
          </div>
          <span>is in progress.</span>
        </div>
      );
    case NotificationCodeEnum.PAYMENT_SUCCESSFUL:
      return (
        <div className="flex items-center gap-2">
          <span>Your payment worth</span>
          <div className="flex items-center gap-1">
            <Coin />
            <span className="text-sm font-semibold text-light-3">
              {additionalData.amount} coins
            </span>
          </div>
          <span>was successful.</span>
        </div>
      );
    case NotificationCodeEnum.PAYMENT_FAILED:
      return (
        <div className="flex items-center gap-2">
          <span>Your payment worth</span>
          <div className="flex items-center gap-1">
            <Coin />
            <span className="text-sm font-semibold text-light-3">
              {additionalData.amount} coins
            </span>
          </div>
          <span>has failed.</span>
        </div>
      );
    case NotificationCodeEnum.WITHDRAWAL_IN_PROGRESS:
      return (
        <div className="flex items-center gap-2">
          <span>Your withdrawal worth</span>
          <div className="flex items-center gap-1">
            <Coin />
            <span className="text-sm font-semibold text-light-3">
              {additionalData.amount} coins
            </span>
          </div>
          <span>is in progress.</span>
        </div>
      );
    case NotificationCodeEnum.LEADERBOARD_REWARD:
      return (
        <div className="flex items-center gap-2">
          <span>You have received a leaderboard reward of</span>
          <div className="flex items-center gap-1">
            <Coin />
            <span className="text-sm font-semibold text-light-3">
              {additionalData.amount} coins
            </span>
          </div>
          <span>for placing #{additionalData.place}.</span>
        </div>
      );
    case NotificationCodeEnum.RAFFLE_REWARD:
      return (
        <div className="flex items-center gap-2">
          <span>You have received a raffle reward of</span>
          <div className="flex items-center gap-1">
            <Coin />
            <span className="text-sm font-semibold text-light-3">
              {additionalData.amount} coins
            </span>
          </div>
        </div>
      );
    case NotificationCodeEnum.TRADE_SUCCESSFUL:
      return (
        <div className="flex items-center gap-2">
          <span>Your trade was successful and you received</span>
          <div className="flex items-center gap-1">
            <Coin />
            <span className="text-sm font-semibold text-light-3">
              {additionalData.amount} coins
            </span>
          </div>
        </div>
      );
    case NotificationCodeEnum.GIFTCARD:
      return (
        <div className="flex items-center gap-2">
          <span>You have received a gift card worth</span>
          <div className="flex items-center gap-1">
            <Coin />
            <span className="text-sm font-semibold text-light-3">
              {additionalData.amount} coins
            </span>
          </div>
        </div>
      );
    case NotificationCodeEnum.PROMOCODE:
      return (
        <div className="flex items-center gap-2">
          <span>You have received a promo code worth</span>
          <div className="flex items-center gap-1">
            <Coin />
            <span className="text-sm font-semibold text-light-3">
              {additionalData.amount} coins
            </span>
          </div>
        </div>
      );
    case NotificationCodeEnum.STAFF_CREDIT:
      return (
        <div className="flex items-center gap-2">
          <span>You have received staff credit worth</span>
          <div className="flex items-center gap-1">
            <Coin />
            <span className="text-sm font-semibold text-light-3">
              {additionalData.amount} coins
            </span>
          </div>
        </div>
      );
    case NotificationCodeEnum.TIP_RECEIVED:
      return (
        <div className="flex items-center gap-2">
          <span>You have received a tip of</span>
          <div className="flex items-center gap-1">
            <Coin />
            <span className="text-sm font-semibold text-light-3">
              {additionalData.amount} coins
            </span>
          </div>
          <span>from {additionalData.username}.</span>
        </div>
      );
    case NotificationCodeEnum.TIP_SENT:
      return (
        <div className="flex items-center gap-2">
          <span>You have sent a tip of</span>
          <div className="flex items-center gap-1">
            <Coin />
            <span className="text-sm font-semibold text-light-3">
              {additionalData.amount} coins
            </span>
          </div>
          <span>to {additionalData.username}.</span>
        </div>
      );
    case NotificationCodeEnum.LEVEL_UNLOCKED:
      return (
        <div className="flex items-center gap-2">
          <span>You have unlocked level</span>
          <span className="text-sm font-semibold text-light-3">
            {additionalData.level}
          </span>
          <span>and received</span>
          <div className="flex items-center gap-1">
            <Coin />
            <span className="text-sm font-semibold text-light-3">
              {additionalData.keysAmount} keys
            </span>
          </div>
          <span>for the case</span>
          <span className="text-sm font-semibold text-light-3">
            {additionalData.caseName}.
          </span>
        </div>
      );
  }
};

export default parseNotification;
