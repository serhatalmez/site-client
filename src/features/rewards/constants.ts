import type { MessageDescriptor } from "@lingui/core";
import { defineMessage } from "@lingui/core/macro";
import { DailyCaseRiskType } from "../battles/types";

export const REWARDS_QUERY_KEYS = {
  REWARDS_INFO: "REWARDS_INFO",
  RANK_CASE: "RANK_CASE",
  REDEEM_RAKE_CASE: "REDEEM_RAKE_CASE",
  REDEEM_RANK_CASE: "REDEEM_RANK_CASE",
} as const;

export const CASE_TYPES: DailyCaseRiskType[] = ["low", "medium", "high"];

const DAILY_CASE_IMAGES = {
  low: "/assets/rewards/daily/low.png",
  medium: "/assets/rewards/daily/medium.png",
  high: "/assets/rewards/daily/high.png",
};

export { DAILY_CASE_IMAGES };
