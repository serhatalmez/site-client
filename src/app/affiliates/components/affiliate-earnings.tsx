import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import { claimAffiliate as claimAffiliateDomain } from "@/features/affiliates/domain";
import { useAffiliatesStore } from "@/features/affiliates/store";
import type { IAffiliate } from "@/features/affiliates/types";

function AffiliateEarnings({ affiliate }: { affiliate: IAffiliate }) {
  const claimAffiliate = async () => {
    const res = await claimAffiliateDomain();

    useAffiliatesStore.setState({
      affiliate: res.data,
    });
  };

  return (
    <>
      <div className="col-span-1 row-span-1 flex w-full items-center justify-between rounded border border-gray-secondary bg-dark-secondary p-4">
        <div className="text-xs text-affiliates-tc">TOTAL EARNINGS</div>
        <div className="flex items-center gap-1">
          <Icons.Coin className="size-3 text-gold-main" />
          <div className="text-sm text-white">{affiliate.totalEarnings}</div>
        </div>
      </div>
      <div className="col-span-1 row-span-1 flex w-full items-center justify-between gap-4 rounded border border-[#58F67B]/10 bg-[#58F67B]/5 p-4">
        <div className="flex flex-col justify-between gap-3">
          <div className="text-xs text-[#58F67B]">CLAIMABLE EARNINGS</div>
          <div className="flex items-center gap-1">
            <Icons.Coin className="size-4 text-gold-main" />
            <div className="font-semibold text-white">
              {affiliate.waitingClaimAmount}
            </div>
          </div>
        </div>
        <div className="flex h-full items-center justify-center">
          <Button
            variant={"deposit"}
            className="h-10 px-8"
            onClick={claimAffiliate}
          >
            Claim
          </Button>
        </div>
      </div>
    </>
  );
}

export default AffiliateEarnings;
