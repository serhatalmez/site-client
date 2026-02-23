import { Trans } from "@lingui/react/macro";

import { Button } from "@/components/ui/button";
import { claimAffiliate as claimAffiliateDomain } from "@/features/affiliates/domain";
import { useAffiliatesStore } from "@/features/affiliates/store";
import type { IAffiliate } from "@/features/affiliates/types";
import CoinIcon from "@/icons/coin.svg";

function AffiliateEarnings({ affiliate }: { affiliate: IAffiliate }) {
  const claimAffiliate = async () => {
    const res = await claimAffiliateDomain();

    useAffiliatesStore.setState({
      affiliate: res.data,
    });
  };

  return (
    <>
      <div className="flex size-full items-center justify-between rounded-lg bg-[#003625] p-6 max-md:col-span-2">
        <div className="flex flex-col justify-between gap-3">
          <div className="flex items-center gap-1">
            <CoinIcon className="size-4" />
            <div className="font-bold text-white">
              {affiliate.waitingClaimAmount}
            </div>
          </div>
          <div className="whitespace-nowrap text-sm font-semibold text-light-3">
            <Trans id="affiliate.earnings.available">Available Earnings</Trans>
          </div>
        </div>
        <div className="flex h-full items-center justify-center">
          <Button
            variant="green"
            className="h-10 px-6 text-sm font-semibold"
            onClick={claimAffiliate}
          >
            <Trans id="affiliate.earnings.claim">Claim</Trans>
          </Button>
        </div>
      </div>
      <div className="flex size-full flex-col gap-3 rounded-lg bg-dark-1 p-6">
        <div className="flex items-center gap-1">
          <CoinIcon className="size-4 text-primary" />
          <div className="font-bold text-white">{affiliate.totalEarnings}</div>
        </div>
        <div className="whitespace-nowrap text-sm font-semibold text-light-3">
          <Trans id="affiliate.earnings.total">Total Earnings</Trans>
        </div>
      </div>
    </>
  );
}

export default AffiliateEarnings;
