export const AFFILIATE_QUERY_KEYS = {
  USED_AFFILIATE: "USED_AFFILIATE",
  CODE_AFFILIATE_INFO: "CODE_AFFILIATE_INFO",
  GET_MY_AFFILIATE: "GET_MY_AFFILIATE",
  GET_AFFILIATE_HISTORY: "GET_AFFILIATE_HISTORY",
  GET_AFFILIATE_REFERRALS: "GET_AFFILIATE_REFERRALS",
};

import { msg } from "@lingui/core/macro";

export const questions = [
  {
    title: msg`Which referrals are counted?`,
    answer: msg`Only referrals that are under your affiliate code and have deposited at least once in the last 30 days are counted.`,
  },
];
