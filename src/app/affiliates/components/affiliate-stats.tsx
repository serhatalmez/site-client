import type { IAffiliate } from "@/features/affiliates/types";
import CoinIcon from "@/icons/coin.svg";
import DepositIcon from "@/icons/deposit.svg";
import LinkIcon from "@/icons/link.svg";
import WageredIcon from "@/icons/wagered.svg";

function AffiliateStats({ affiliate }: { affiliate: IAffiliate }) {
  return (
    <>
      <div className="col-span-1 row-span-1 flex w-full gap-6 rounded border border-gray-secondary bg-dark-secondary p-4 px-6">
        <div className="flex items-center justify-center">
          <LinkIcon className="size-6 text-yellow-2" />
        </div>
        <div className="flex flex-col justify-between gap-1">
          <div className="text-xs text-foreground/50">AFFILIATES</div>
          <div className="font-semibold text-white">{affiliate.usersCount}</div>
        </div>
      </div>
      <div className="col-span-1 row-span-1 flex w-full gap-6 rounded border border-gray-secondary bg-dark-secondary p-4 px-6">
        <div className="flex items-center justify-center">
          <WageredIcon className="size-6 text-yellow-2" />
        </div>
        <div className="flex flex-col justify-between gap-1">
          <div className="text-xs text-foreground/50">TOTAL PLAYED</div>
          <div className="flex items-center gap-1">
            <CoinIcon className="size-3 text-yellow-2" />
            <div className="font-semibold text-white">
              {affiliate.totalWagered}
            </div>
          </div>
        </div>
      </div>
      <div className="col-span-1 row-span-1 flex w-full gap-6 rounded border border-gray-secondary bg-dark-secondary p-4 px-6">
        <div className="flex items-center justify-center">
          <DepositIcon className="size-6 text-yellow-2" />
        </div>
        <div className="flex flex-col justify-between gap-1">
          <div className="text-xs text-foreground/50">TOTAL DEPOSITED</div>
          <div className="flex items-center gap-1">
            <CoinIcon className="size-3 text-yellow-2" />
            <div className="font-semibold text-white">
              {affiliate.totalDeposited}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default AffiliateStats;
