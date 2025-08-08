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
      <div className="col-span-1 row-span-1 flex w-full items-center justify-between rounded border border-dark-1 bg-dark-2 p-4">
        <div className="text-xs text-light-3">
          <Trans id="affiliate.earnings.total">TOTAL EARNINGS</Trans>
        </div>
        <div className="flex items-center gap-1">
          <CoinIcon className="size-3 text-yellow-2" />
          <div className="text-sm text-white">{affiliate.totalEarnings}</div>
        </div>
      </div>
      <div className="col-span-1 row-span-1 flex w-full items-center justify-between gap-4 rounded border border-[#58F67B]/10 bg-[#58F67B]/5 p-4">
        <div className="flex flex-col justify-between gap-3">
          <div className="text-xs text-[#58F67B]">
            <Trans id="affiliate.earnings.claimable">CLAIMABLE EARNINGS</Trans>
          </div>
          <div className="flex items-center gap-1">
            <CoinIcon className="size-4 text-yellow-2" />
            <div className="font-semibold text-white">
              {affiliate.waitingClaimAmount}
            </div>
          </div>
        </div>
        <div className="flex h-full items-center justify-center">
          <Button
            variant="green"
            className="h-10 px-8"
            onClick={claimAffiliate}
          >
            <Trans id="affiliate.earnings.claim">Claim</Trans>
          </Button>
        </div>
      </div>
    </>
  );
}

export default AffiliateEarnings;
