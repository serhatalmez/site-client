import Image from "next/image";
import { useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import { Stats } from "@/app/affiliates/components/stats";
import { Button } from "@/components/ui/button";
import { Divider } from "@/components/ui/divider";
import { Input } from "@/components/ui/input";
import { Icons } from "@/constants/icons";
import { useAppStore } from "@/features/app/store";
import { useAffiliatesStore } from "@/features/affiliates/store";
import {
  changeAffiliateCode as changeAffiliateCodeDomain,
  claimAffiliate as claimAffiliateDomain,
} from "@/features/affiliates/domain";

import toast from "react-hot-toast";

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

    res.success &&
      toast.success("Affiliate code changed to '" + code + "' successfully!");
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
    <div className="flex flex-col w-full gap-4">
      <div className="flex flex-col w-full gap-4">
        <div className="flex flex-col w-full p-2 border rounded-md border-gray-secondary bg-dark-secondary lg:flex-row lg:gap-6">
          <div className="flex items-center w-32 gap-4 p-2 lg:flex-col">
            <Image
              src={me?.avatar || "/images/avatar.png"}
              alt="avatar"
              width={100}
              height={100}
              className="rounded"
            />
            <div className="flex flex-col gap-1 lg:flex-row lg:gap-2">
              <div className="max-w-[55px] overflow-hidden truncate text-white">
                {me?.displayName}
              </div>
              <div className="relative w-fit whitespace-nowrap rounded border border-primary px-2 py-0.5 text-sm text-gold-main">
                Tier 1
              </div>
            </div>
          </div>
          <div className="flex flex-col items-center justify-between w-full gap-2 p-2">
            <div className="flex items-center justify-between w-full h-12 p-2 border rounded-md border-gray-secondary bg-dark-secondary">
              <div className="flex items-center gap-2.5">
                <div className="p-2 px-4 text-xs text-white border rounded w-fit whitespace-nowrap border-gray-b bg-gray-secondary">
                  Your code
                </div>
                <Divider size={"one-md"} />
                <Input
                  variant="transparent"
                  className="p-0"
                  defaultValue={affiliate?.code}
                  maxLength={10}
                  minLength={3}
                  onChange={(e) => setSetCode(e.target.value)}
                  value={setCode}
                />
              </div>
              <Button
                size={"sm"}
                className="w-24 h-8 px-4 mr-1 rounded"
                onClick={() => changeAffiliateCode(setCode)}
              >
                Set Code
              </Button>
            </div>
            <div className="flex items-center justify-between w-full gap-4">
              <div className="flex items-center justify-between w-full h-12 gap-4 p-2 text-sm text-white border rounded-md border-gray-secondary bg-dark-secondary">
                <div className="flex items-center">
                  <div className="p-2 mr-1 text-xs text-white rounded w-fit whitespace-nowrap">
                    <Icons.Link />
                  </div>
                  <Divider size={"one-md"} />
                  <span className="ml-2">
                    csgold.bet/r/
                    {(setCode !== affiliate?.code && setCode) ||
                      affiliate?.code}
                  </span>
                </div>
                <Button
                  size={"sm"}
                  className="w-24 h-8 px-4 mr-1 rounded"
                  onClick={() => handleCopy()}
                >
                  Copy
                </Button>
              </div>
            </div>
            <div className="relative flex items-end justify-center w-full h-12 gap-4 px-1 py-3">
              <div className="relative h-1.5 w-full rounded-md bg-[#101012]">
                <div
                  className={"relative h-1.5 min-w-8 rounded-md bg-primary"}
                  style={{
                    width: `${((affiliate?.level || 1) - 1) * 20}%`,
                  }}
                >
                  <div className="flex items-center justify-end size-full blur-sm">
                    <div className="absolute w-1/3 h-px bg-white mix-blend-plus-lighter"></div>
                  </div>
                </div>
                <div className="absolute top-0 flex justify-between size-full">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div
                      key={i}
                      className={twMerge(
                        "size-fit h-full w-px text-sm text-white",
                        affiliate?.level &&
                          i < affiliate?.level &&
                          "text-gold-main",
                      )}
                    ></div>
                  ))}
                </div>
              </div>
              <div className="absolute top-0 flex justify-between w-full h-12">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    className={twMerge(
                      "size-fit text-sm text-white",
                      affiliate?.level &&
                        i < affiliate?.level &&
                        "text-gold-main",
                    )}
                  >
                    Tier {i + 1}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 lg:h-full lg:grid-cols-3">
          <div className="box-border flex items-center justify-start gap-4 px-5 py-4 border rounded-md size-full border-gray-secondary bg-dark-secondary">
            <div className="flex items-center justify-center">
              <Icons.Link className="size-6 text-gold-main" />
            </div>
            <div className="flex flex-col justify-between">
              <div className="text-xs text-white/50">Affiliates</div>
              <div className="text-sm text-white">{affiliate?.usersCount}</div>
            </div>
          </div>
          <div className="box-border flex items-center justify-start gap-4 px-5 py-4 border rounded-md size-full border-gray-secondary bg-dark-secondary">
            <div className="flex items-center justify-center">
              <Icons.Wagered className="size-6 text-gold-main" />
            </div>
            <div className="flex flex-col justify-between">
              <div className="text-xs text-white/50">Total Played</div>
              <div className="text-sm text-white text-bold">
                {affiliate?.totalWagered}
              </div>
            </div>
          </div>
          <div className="box-border flex items-center justify-between gap-4 px-5 py-4 border rounded-md size-full border-gray-secondary bg-dark-secondary">
            <div className="flex flex-col justify-between gap-1">
              <div className="text-xs text-gold-main">Available earnings</div>
              <div className="flex items-center text-sm font-bold text-gold-main">
                <Icons.Coin className="mr-1 size-4" />
                {affiliate?.waitingClaimAmount}
              </div>
            </div>
            <div>
              <Button className="w-24" size="lg" onClick={claimAffiliate}>
                Claim
              </Button>
            </div>
          </div>
          <div className="box-border flex items-center justify-start gap-4 px-5 py-4 border rounded-md size-full border-gray-secondary bg-dark-secondary">
            <div className="flex items-center justify-center">
              <Icons.Deposit className="size-6 text-gold-main" />
            </div>
            <div className="flex flex-col justify-between">
              <div className="text-xs text-white/50">Total Deposited</div>
              <div className="flex items-center text-sm font-bold text-white">
                <Icons.Coin className="mr-1 size-4" />
                {affiliate?.totalDeposited}
              </div>
            </div>
          </div>
          <div className="box-border flex items-center justify-start gap-4 px-5 py-4 border rounded-md size-full border-gray-secondary bg-dark-secondary">
            <div className="flex items-center justify-center">
              <Icons.AffiliateRewards className="size-6 text-gold-main" />
            </div>
            <div className="flex flex-col justify-between">
              <div className="text-xs text-white/50">Total Earned</div>
              <div className="flex items-center text-sm font-bold text-white">
                <Icons.Coin className="mr-1 size-4" />
                {affiliate?.totalEarnings}
              </div>
            </div>
          </div>
          <div className="box-border flex items-center justify-between gap-4 px-5 py-4 border rounded-md size-full border-gray-secondary bg-dark-secondary">
            <div className="flex flex-col justify-between w-2/3">
              <div className="text-xs text-gold-main">Affiliate Banners</div>
            </div>
            <div>
              <Button className="w-24" size="lg">
                Create
              </Button>
            </div>
          </div>
        </div>
      </div>
      <div className="flex size-full flex-col gap-2.5 rounded-md border border-gray-secondary bg-dark-secondary p-2">
        <div className="flex gap-3">
          <Button
            className="w-24 text-xs h-7"
            variant={selectedTab === "all_time" ? "default" : "secondary"}
            size={"sm"}
            onClick={() => {
              setStart("2020-1-1");
              setEnd("2100-1-1");

              setSelectedTab("all_time");
            }}
          >
            All Time
          </Button>
          <Button
            className="w-24 text-xs h-7"
            variant={selectedTab === "past_month" ? "default" : "secondary"}
            size={"sm"}
            onClick={() => {
              const pastMonthStart = new Date();
              pastMonthStart.setMonth(pastMonthStart.getMonth() - 1);
              setStart(getFormattedDate(pastMonthStart));

              setEnd(getFormattedDate(new Date()));

              setSelectedTab("past_month");
            }}
          >
            Past Month
          </Button>
          <Button
            className="w-24 text-xs h-7"
            variant={selectedTab === "past_week" ? "default" : "secondary"}
            size={"sm"}
            onClick={() => {
              const pastWeekStart = new Date();
              pastWeekStart.setDate(new Date().getDate() - 7);
              setStart(getFormattedDate(pastWeekStart));

              setEnd(getFormattedDate(new Date()));

              setSelectedTab("past_week");
            }}
          >
            Past Week
          </Button>
        </div>
        <Stats />
      </div>
    </div>
  );
};

export { Overview };
