import { Trans } from "@lingui/react/macro";

import type { IAffiliate } from "@/features/affiliates/types";
import BattleGroup from "@/icons/battle_group.svg";
import CoinIcon from "@/icons/coin.svg";

function AffiliateStats({ affiliate }: { affiliate: IAffiliate }) {
  return (
    <>
      <div className="flex w-full rounded-lg bg-dark-1 p-6 h-full">
        <div className="flex flex-col justify-between gap-3">
          <div className="flex items-center gap-1.5">
            <CoinIcon className="size-4 text-primary" />
            <div className="font-bold text-white">
              {affiliate.totalDeposited}
            </div>
          </div>
          <div className="text-sm text-light-3 font-semibold">
            <Trans id="affiliates.stats.totaldeposited">Total Deposits</Trans>
          </div>
        </div>
      </div>
      <div className="flex flex-col justify-between gap-3 rounded-lg bg-dark-1 p-6 w-full h-full">
        <div className="flex items-center gap-2">
          <CoinIcon className="size-4 text-primary" />
          <div className="font-bold text-white">{affiliate.totalWagered}</div>
        </div>
        <div className="text-sm text-light-3 font-semibold">
          <Trans id="affiliates.stats.totalplayed">Total Played</Trans>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-3 rounded-lg bg-dark-1 p-6 w-full h-full">
        <div className="flex items-center gap-2">
          <BattleGroup className="size-4 text-light-2" />
          <div className="font-bold text-white">{affiliate.usersCount}</div>
        </div>
        <div className="text-sm text-light-3 font-semibold">
          <Trans id="affiliates.stats.totalreferrals">Total Referrals</Trans>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-3 rounded-lg bg-dark-1 p-6 w-full h-full max-md:col-span-2">
        <div className="flex items-center gap-2">
          <BattleGroup className="size-4 text-light-2" />
          <div className="font-bold text-white">{affiliate.uniqueDepositorsCount}</div>
        </div>
        <div className="text-sm text-light-3 font-semibold">
          <Trans id="affiliates.stats.activereferrals">Active Referrals</Trans>
        </div>
      </div>
    </>
  );
}

export default AffiliateStats;
