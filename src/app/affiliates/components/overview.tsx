import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useShallow } from "zustand/react/shallow";

import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import {
  changeAffiliateCode as changeAffiliateCodeDomain,
  claimAffiliate as claimAffiliateDomain,
} from "@/features/affiliates/domain";
import { useAffiliatesStore } from "@/features/affiliates/store";
import { useAppStore } from "@/features/app/store";

const Overview = () => {
  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));
  const { affiliate } = useAffiliatesStore(useShallow((state) => state));

  const [setCode, setSetCode] = useState("");
  const [selectedTab, setSelectedTab] = useState("all_time");
  useEffect(() => {
    setSetCode(affiliate?.code || "");
  }, [affiliate]);

  const changeAffiliateCode = async (code: string) => {
    const res = await changeAffiliateCodeDomain(code);

    useAffiliatesStore.setState({
      affiliate: res.data,
    });

    if (res.success) {
      toast.success(`Affiliate code changed to ${code} successfully!`);
    }
  };

  const claimAffiliate = async () => {
    const res = await claimAffiliateDomain();

    useAffiliatesStore.setState({
      affiliate: res.data,
    });
  };

  const getFormattedDate = (date: Date) => {
    return date.toISOString().split("T")[0];
  };

  const setStart = (date: string) => {
    useAffiliatesStore.setState({
      start: date,
    });
  };

  const setEnd = (date: string) => {
    useAffiliatesStore.setState({
      end: date,
    });
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(
      `csgold.bet/r/${(setCode !== affiliate?.code && setCode) || affiliate?.code}`,
    );
    toast.success("Copied to clipboard!");
  };

  return (
    <div className="flex w-full flex-col gap-4">
      <div className="grid w-full gap-4 sm:grid-cols-1 md:grid-cols-3">
        <div className="col-span-1 row-span-1 flex w-full gap-4 rounded-md border border-gray-secondary bg-dark-secondary p-4 md:col-span-2 md:row-span-2"></div>
        <div className="col-span-1 row-span-1 flex w-full items-center justify-between rounded-md border border-gray-secondary bg-dark-secondary p-4">
          <div className="text-xs text-affiliates-tc">TOTAL EARNINGS</div>
          <div className="flex items-center gap-1">
            <Icons.Coin className="size-3 text-gold-main" />
            <div className="text-sm text-white">{affiliate?.totalEarnings}</div>
          </div>
        </div>
        <div className="col-span-1 row-span-1 flex w-full items-center justify-between gap-4 rounded-md border border-[#58F67B]/10 bg-[#58F67B]/5 p-4">
          <div className="flex flex-col justify-between gap-3">
            <div className="text-xs text-[#58F67B]">CLAIMABLE EARNINGS</div>
            <div className="flex items-center gap-1">
              <Icons.Coin className="size-4 text-gold-main" />
              <div className="font-semibold text-white">
                {affiliate?.totalEarnings}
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
        <div className="col-span-1 row-span-1 flex w-full gap-6 rounded-md border border-gray-secondary bg-dark-secondary p-4 px-6">
          <div className="flex items-center justify-center">
            <Icons.Link className="size-6 text-gold-main" />
          </div>
          <div className="flex flex-col justify-between gap-1">
            <div className="text-xs text-foreground/50">AFFILIATES</div>
            <div className="font-semibold text-white">
              {affiliate?.usersCount}
            </div>
          </div>
        </div>
        <div className="col-span-1 row-span-1 flex w-full gap-6 rounded-md border border-gray-secondary bg-dark-secondary p-4 px-6">
          <div className="flex items-center justify-center">
            <Icons.Wagered className="size-6 text-gold-main" />
          </div>
          <div className="flex flex-col justify-between gap-1">
            <div className="text-xs text-foreground/50">TOTAL PLAYED</div>
            <div className="flex items-center gap-1">
              <Icons.Coin className="size-3 text-gold-main" />
              <div className="font-semibold text-white">
                {affiliate?.totalWagered}
              </div>
            </div>
          </div>
        </div>
        <div className="col-span-1 row-span-1 flex w-full gap-6 rounded-md border border-gray-secondary bg-dark-secondary p-4 px-6">
          <div className="flex items-center justify-center">
            <Icons.Deposit className="size-6 text-gold-main" />
          </div>
          <div className="flex flex-col justify-between gap-1">
            <div className="text-xs text-foreground/50">TOTAL DEPOSITED</div>
            <div className="flex items-center gap-1">
              <Icons.Coin className="size-3 text-gold-main" />
              <div className="font-semibold text-white">
                {affiliate?.totalDeposited}
              </div>
            </div>
          </div>
        </div>
        <div className="col-span-1 row-span-1 flex w-full items-center justify-between rounded-md border border-gray-secondary bg-dark-secondary p-4 md:col-span-3 md:row-span-1">
          <div className="flex items-center gap-6">
            <div className="flex items-center justify-center">
              <Icons.AffiliateBanners className="size-8 text-gold-main" />
            </div>
            <div className="flex flex-col gap-2">
              <div className="text-sm font-semibold text-white">
                Affiliate Banners
              </div>
              <div className="text-sm text-affiliates-tc">
                Reach bigger audiences with customised CSGold graphics
              </div>
            </div>
          </div>
          <Button size={"md"} className="h-10 font-semibold">
            Create
          </Button>
        </div>
      </div>
    </div>
  );
};

export { Overview };
