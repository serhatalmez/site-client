import type { MessageDescriptor } from "@lingui/core";
import { defineMessage } from "@lingui/core/macro";

import type { TPrizePoolType } from "../battles/types";

export const REWARDS_QUERY_KEYS = {
  REWARDS_INFO: "REWARDS_INFO",
  RANK_CASE: "RANK_CASE",
  REDEEM_RAKE_CASE: "REDEEM_RAKE_CASE",
  REDEEM_RANK_CASE: "REDEEM_RANK_CASE",
} as const;

export const CASE_TYPES: TPrizePoolType[] = ["daily", "weekly", "monthly"];

export const CASE_TYPE_LABELS: Record<TPrizePoolType, MessageDescriptor> = {
  daily: defineMessage({
    id: "rewards.case.label.daily",
    message: "Daily Case",
  }),
  weekly: defineMessage({
    id: "rewards.case.label.weekly",
    message: "Weekly Case",
  }),
  monthly: defineMessage({
    id: "rewards.case.label.monthly",
    message: "Monthly Case",
  }),
};

const RAKEBACK_IMAGES = {
  daily: "/assets/rewards/daily-rake.png",
  weekly: "/assets/rewards/weekly-rake.png",
  monthly: "/assets/rewards/monthly-rake.png",
};

export const MINIMUM_RAKEBACK_BALANCE = 0.01;

export { RAKEBACK_IMAGES };
