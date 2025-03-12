import { Copy } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import { LevelArea } from "@/components/level-area";
import { Button } from "@/components/ui/button";
import { Divider } from "@/components/ui/divider";
import { Icons } from "@/constants/icons";
import {
  changeAffiliateCode as changeAffiliateCodeDomain,
  claimAffiliate as claimAffiliateDomain,
} from "@/features/affiliates/domain";
import { useAffiliatesStore } from "@/features/affiliates/store";
import { useAppStore } from "@/features/app/store";

import { TierList } from "./tiers";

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
      `https://csgold.bet/r/${(setCode !== affiliate?.code && setCode) || affiliate?.code}`,
    );
    toast.success("Copied to clipboard!");
  };

  return (
    <div className="flex w-full flex-col gap-4">
      <div className="grid w-full gap-4 sm:grid-cols-1 md:grid-cols-3">
        <div className="col-span-1 row-span-1 flex w-full flex-col justify-between gap-6 rounded-md border border-gray-secondary bg-dark-secondary p-4 md:col-span-2 md:row-span-2 2xl:flex-row">
          <div className="flex size-full flex-col justify-between gap-6">
            <div className="flex w-full items-center gap-4">
              <Image
                src={me?.avatar || "/images/avatars/default.png"}
                alt="avatar"
                width={44}
                height={44}
                className="rounded"
              />
              <div className="flex items-center gap-2">
                <div className="font-semibold text-white">
                  {me?.displayName}
                </div>
                {me && (
                  <LevelArea
                    level={me.currentLevel.Level}
                    rank={me.currentLevel.Tier}
                    useRank
                    className="text-white/50"
                  />
                )}
              </div>
            </div>
            <div className="flex w-full flex-col gap-3">
              <div className="h-2 w-full rounded bg-gray-dark">
                <div
                  className="h-2 rounded bg-gold-main"
                  style={{
                    width: `${(affiliate?.level || 1) * 20}%`,
                  }}
                />
              </div>
              {affiliate?.level && (
                <div className="flex items-center justify-between">
                  {TierList.map((tier, i) => (
                    <div
                      key={i}
                      className={twMerge(
                        "flex h-8 items-center justify-center gap-2 rounded px-1.5 md:px-3",
                        i === affiliate.level - 1 && "pl-1",
                      )}
                      style={{
                        backgroundColor: `${tier.color}33`,
                        opacity: i !== affiliate.level - 1 ? 0.5 : 1,
                      }}
                    >
                      <Image
                        src={tier.icon}
                        alt="tier"
                        width={24}
                        height={24}
                        className="pt-0.5"
                      />
                      {i === affiliate.level - 1 && (
                        <div
                          className="text-xs"
                          style={{
                            color: tier.color,
                          }}
                        >
                          {tier.name}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="flex size-full flex-col justify-between gap-6">
            <div className="flex items-center justify-between gap-3">
              <div className="flex h-11 w-full items-center gap-4 rounded bg-dark-main p-4">
                <div className="hidden text-xs text-affiliates-tc md:block md:text-sm">
                  Your code
                </div>
                <div className="text-xs text-affiliates-tc md:hidden">Code</div>
                <Divider size="one-md" />
                <input
                  type="text"
                  className={
                    "w-28 max-w-28 text-xs font-semibold text-white md:text-sm"
                  }
                  value={setCode}
                  onChange={(e) => setSetCode(e.target.value)}
                />
              </div>
              <Button
                variant={"secondary"}
                className="h-full !w-[80px] min-w-[80px] px-4"
                onClick={() => changeAffiliateCode(setCode)}
              >
                <span className="hidden md:block">Set Code</span>
                <span className="md:hidden">Set</span>
              </Button>
            </div>
            <div className="flex items-center justify-between gap-3">
              <div className="flex size-full h-11 items-center gap-4 rounded bg-dark-main p-4">
                <div className="text-xs text-affiliates-tc md:text-sm">
                  https://<span className="text-white">csgold.bet/r/</span>
                  <span className="text-gold-main">{affiliate?.code}</span>
                </div>
              </div>
              <Button
                className="h-full !w-[80px] min-w-[80px] px-4"
                onClick={handleCopy}
              >
                <div className="flex items-center gap-2">
                  <span>Copy</span>
                  <Copy className="hidden size-3.5 text-black md:block" />
                </div>
              </Button>
            </div>
          </div>
        </div>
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
        <div className="col-span-1 row-span-1 flex w-full flex-col items-center justify-between gap-3 rounded-md border border-gray-secondary bg-dark-secondary p-4 md:col-span-3 md:row-span-1 md:flex-row">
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
          <div className="flex w-full items-center justify-center md:w-auto">
            <Button size={"md"} className="h-10 w-full font-semibold md:w-auto">
              Create
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export { Overview };
