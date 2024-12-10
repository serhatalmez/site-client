import { useMutation } from "@tanstack/react-query";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { LevelArea } from "@/components/level-area";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Icons } from "@/constants/icons";
import { useProfileContext } from "@/contexts/ProfileContext";
import { useAppStore } from "@/features/app/store";
import { useModalStore } from "@/features/modal/store";
import { EModalType } from "@/features/modal/types";
import { logout, setUserSettings } from "@/features/user/domain";
import useClipboard from "@/hooks/useClipboard";
import { commafy } from "@/utils/commafy";

import OverviewConnectAccounts from "./overview-connect-accounts";

const Overview = () => {
  const { statistics, loading } = useProfileContext();
  const [tradeLink, setTradeLink] = useState("");
  const { copy } = useClipboard();

  const { volume, me } = useAppStore(
    useShallow((state) => ({
      volume: state.volume,
      me: state.me,
    })),
  );

  const { toggleModal } = useModalStore(
    useShallow((state) => ({
      toggleModal: state.toggleModal,
    })),
  );

  useEffect(() => {
    if (me) {
      setTradeLink(me.tradeUrl);
    }
  }, [me]);

  const logoutMutation = useMutation({
    mutationFn: logout,
    onSuccess: () => {
      useAppStore.setState({ me: null });
    },
  });

  const setUserSettingsMutation = useMutation({
    mutationFn: setUserSettings,
    onSuccess: (res) => {
      if (!me || !res.data) return;
      useAppStore.setState({ me: { ...me, ...res.data } });
    },
  });

  const updateTradeUrl = () => {
    setUserSettingsMutation.mutate({
      tradeUrl: tradeLink,
    });
  };

  const updateIsAnon = (isAnon: boolean) => {
    setUserSettingsMutation.mutate({
      isAnon,
    });
  };

  const findMyTradeUrl = () => {
    window.open(
      "https://steamcommunity.com/id/me/tradeoffers/privacy#trade_offer_access_url",
      "_blank",
    );
  };

  return (
    <>
      {me && (
        <div className="flex flex-col gap-4">
          <div className="box-border flex size-full flex-col items-center gap-4 rounded-md border border-gray-secondary bg-gray-main p-4">
            <div className="flex w-full items-center justify-between">
              <div className="flex items-center justify-center gap-3">
                <Image
                  width={32}
                  height={32}
                  src={me.avatar}
                  alt="User Avatar"
                  className="rounded-md"
                />
                <div className="flex flex-col">
                  <span className="font-medium">{me.displayName}</span>
                  <span
                    className="cursor-pointer text-xs text-white/50 transition-colors hover:text-gold-main"
                    onClick={() => copy(me.steamId)}
                  >
                    @{me.steamId}
                  </span>
                </div>
              </div>
              <Button
                variant="secondary"
                className="flex items-center gap-2 hover:text-red-500"
                onClick={() => logoutMutation.mutate()}
                loading={logoutMutation.isPending}
                size="sm"
              >
                Log Out <Icons.Logout />
              </Button>
            </div>
            <div className="h-px w-full bg-gray-17" />
            <div className="flex w-full items-center gap-6">
              <div className="flex flex-col justify-between gap-1">
                <div className="text-sm text-white/50">Level</div>

                <div className="flex items-center gap-1.5">
                  <LevelArea
                    level={me.currentLevel.Level}
                    rank={me.currentLevel.Tier}
                    role={me.role}
                    useRank={true}
                    size={"sm"}
                    className="px-4"
                  />
                </div>
              </div>
              <div className="flex h-10 flex-col justify-between gap-1">
                <div className="text-sm text-white/50">Rank</div>
                <div className="flex items-center gap-1.5">
                  <Image
                    src={`/assets/v2/ICONS/${me.currentLevel.Tier.toLowerCase()}.webp`}
                    alt=""
                    width={12}
                    height={8}
                    className="size-4"
                  />
                  <span className="text-sm text-white">
                    {me.currentLevel.Tier}
                  </span>
                </div>
              </div>
              <div className="ml-2 flex h-10 w-full flex-col justify-between gap-1">
                <div className="flex w-full items-center justify-between text-sm text-white/50">
                  <div className="flex items-center gap-1">
                    <span>Progress</span>
                    <span className="text-xs text-white">
                      ({me.xp}/{me.nextLevel.XP} xp)
                    </span>
                  </div>
                  <span
                    className="cursor-pointer text-xs text-gold-main"
                    onClick={() => toggleModal(EModalType.XP_BREAKDOWN, "open")}
                  >
                    XP Breakdown
                  </span>
                </div>
                <div className="h-2 w-full rounded-md bg-white/20">
                  <div
                    className="h-full rounded-md bg-gold-main transition-all"
                    style={{ width: `${me.levelProgress}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="box-border flex size-full flex-col items-center gap-4 rounded-md border border-gray-secondary bg-gray-main p-4">
            <div className="flex w-full items-center justify-between">
              <div className="flex items-center justify-center gap-3">
                <span className="font-medium">Statistics</span>
              </div>
            </div>
            <div className="h-px w-full bg-gray-17" />
            <div className="flex w-full">
              {loading && (
                <span className="whitespace-nowrap">Loading statistics...</span>
              )}
              {statistics && !loading && (
                <div className="grid size-full min-h-48 grid-cols-2 gap-4 lg:grid-cols-3">
                  <div className="flex w-full flex-col items-center justify-center rounded-md border border-gray-b bg-gray-secondary px-6 py-4 md:w-auto">
                    <span className="text-sm font-light text-white/50">
                      Rewards Claimed
                    </span>
                    <span className="flex items-center gap-1 text-lg font-semibold">
                      <Icons.Coin />
                      {commafy(statistics.rewardsClaimed)}
                    </span>
                  </div>
                  <div className="flex w-full flex-col items-center justify-center rounded-md border border-gray-b bg-gray-secondary px-6 py-4 md:w-auto">
                    <span className="text-sm font-light text-white/50">
                      Affiliate Revenue
                    </span>
                    <span className="flex items-center gap-1 text-lg font-semibold">
                      <Icons.Coin />
                      {commafy(statistics.affiliateRevenue)}
                    </span>
                  </div>
                  <div className="flex w-full flex-col items-center justify-center rounded-md border border-gray-b bg-gray-secondary px-6 py-4 md:w-auto">
                    <span className="text-sm font-light text-white/50">
                      Deposited
                    </span>
                    <span className="flex items-center gap-1 text-lg font-semibold">
                      <Icons.Coin />
                      {commafy(statistics.totalDeposited)}
                    </span>
                  </div>
                  <div className="flex w-full flex-col items-center justify-center rounded-md border border-gray-b bg-gray-secondary px-6 py-4 md:w-auto">
                    <span className="text-sm font-light text-white/50">
                      Biggest Win
                    </span>
                    <span className="flex items-center gap-1 text-lg font-semibold">
                      <Icons.Coin />
                      {commafy(statistics.biggestWin)}
                    </span>
                  </div>
                  <div className="flex w-full flex-col items-center justify-center rounded-md border border-gray-b bg-gray-secondary px-6 py-4 md:w-auto">
                    <span className="text-sm font-light text-white/50">
                      Wagered
                    </span>
                    <span className="flex items-center gap-1 text-lg font-semibold">
                      <Icons.Coin />
                      {commafy(statistics.totalWagered)}
                    </span>
                  </div>
                  <div className="flex w-full flex-col items-center justify-center rounded-md border border-gray-b bg-gray-secondary px-6 py-4 md:w-auto">
                    <span className="text-sm font-light text-white/50">
                      Affiliate Claims
                    </span>
                    <span className="flex items-center gap-1 text-lg font-semibold">
                      <Icons.Coin />
                      {commafy(statistics.affiliateClaims)}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
          {/* <div className="box-border flex flex-col items-center gap-4 p-4 border rounded-md size-full border-gray-secondary bg-gray-main">
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center justify-center gap-3">
                <span className="font-medium">Connected Accounts</span>
              </div>
            </div>
            <div className="w-full h-px bg-gray-17" />
            <div className="flex flex-col items-center justify-center w-full gap-4">
              <div className="grid w-full grid-cols-3 gap-4">
                <div className="flex items-center justify-between rounded-lg border border-gray-b bg-gradient-to-r from-[#1b2838]/10 to-gray-secondary p-4 hover:from-[#1b2838]/20">
                  <div className="flex items-center gap-3">
                    <Icons.Steam className="size-5 text-[#1b2838]/50" />
                    <span className="text-sm font-medium text-[#1b2838]/50">
                      Steam
                    </span>
                  </div>
                  <Button
                    variant="secondary"
                    size="sm"
                    className="w-24 bg-[#1b2838]/10 hover:bg-[#1b2838]/20"
                    disabled
                  >
                    Connected
                  </Button>
                </div>

                <div className="flex items-center justify-between rounded-lg border border-gray-b bg-gradient-to-r from-[#5865F2]/10 to-gray-secondary p-4 hover:from-[#5865F2]/20">
                  <div className="flex items-center gap-3">
                    <Icons.Discord className="size-5 text-[#5865F2]/50" />
                    <span className="text-sm font-medium text-[#5865F2]/50">
                      Discord
                    </span>
                  </div>
                  <Button
                    variant="secondary"
                    size="sm"
                    className="w-24 bg-[#5865F2]/10 hover:bg-[#5865F2]/20"
                    disabled
                  >
                    Connected
                  </Button>
                </div>

                <div className="flex items-center justify-between rounded-lg border border-gray-b bg-gradient-to-r from-[#1DA1F2]/10 to-gray-secondary p-4 hover:from-[#1DA1F2]/20">
                  <div className="flex items-center gap-3">
                    <Icons.Twitter className="size-5 text-[#1DA1F2]/50" />
                    <span className="text-sm font-medium text-[#1DA1F2]/50">
                      Twitter
                    </span>
                  </div>
                  <Button
                    variant="secondary"
                    size="sm"
                    className="w-24 bg-[#1DA1F2]/10 hover:bg-[#1DA1F2]/20"
                    disabled
                  >
                    Connected
                  </Button>
                </div>
              </div>
            </div>
          </div> */}
          <OverviewConnectAccounts />
          {/* <div className="box-border flex flex-col items-center gap-4 p-4 border rounded-md size-full border-gray-secondary bg-gray-main">
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center justify-center gap-3">
                <span className="font-medium">Notifications</span>
              </div>
            </div>
            <div className="w-full h-px bg-gray-17" />
            <div className="flex flex-col items-center justify-center w-full gap-4">
              <div className="flex items-center justify-between w-full h-8">
                <div className="flex items-center gap-3">
                  <span className="text-white/50">Email Notifications</span>
                </div>
                <div className="flex justify-end w-1/4">
                  <Switch checked={me?.emailNotifications} />
                </div>
              </div>
              <div className="flex items-center justify-between w-full h-8">
                <div className="flex items-center gap-3">
                  <span className="text-white/50">Push Notifications</span>
                </div>
                <div className="flex justify-end w-1/4">
                  <Switch checked={me?.pushNotifications} />
                </div>
              </div>
            </div>
          </div> */}
          <div className="box-border flex size-full flex-col items-center gap-4 rounded-md border border-gray-secondary bg-gray-main p-4">
            <div className="flex w-full items-center justify-between">
              <div className="flex items-center justify-center gap-3">
                <span className="font-medium">Account Settings</span>
              </div>
            </div>
            <div className="h-px w-full bg-gray-17" />
            <div className="flex w-full flex-col items-center justify-center gap-4">
              <div className="flex h-8 w-full items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex flex-col text-white/50">
                    Trade URL
                    <span
                      className="text-sm text-white/25 hover:cursor-pointer hover:text-gold-main"
                      onClick={findMyTradeUrl}
                    >
                      Find your trade url here
                    </span>
                  </span>
                </div>
                <div className="flex w-3/4 justify-end gap-2">
                  <Input
                    className="h-10 w-full"
                    onChange={(e) => setTradeLink(e.target.value)}
                    value={tradeLink}
                    placeholder="Enter your trade URL"
                  />
                  <Button
                    onClick={updateTradeUrl}
                    size="lg"
                    variant={"secondary"}
                    className="w-[18.5%]"
                    loading={setUserSettingsMutation.isPending}
                  >
                    Save
                  </Button>
                </div>
              </div>
              <div className="flex h-8 w-full items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-white/50">Overall Volume</span>
                </div>
                <div className="w-1/4">
                  <Slider
                    value={[volume * 100]}
                    max={100}
                    min={0}
                    step={1}
                    onValueChange={(value) => {
                      useAppStore.setState({ volume: value[0] / 100 });
                    }}
                  />
                </div>
              </div>

              <div className="flex h-8 w-full items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-white/50">Anonymous Mode</span>
                </div>
                <div className="flex w-1/4 justify-end">
                  <Switch
                    checked={me?.isAnon}
                    onCheckedChange={() => updateIsAnon(!me?.isAnon)}
                  />
                </div>
              </div>
              <div className="flex h-8 w-full items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-white/50">
                    Two Factor Authentication (2FA)
                  </span>
                </div>
                <div className="flex w-1/4 justify-end">
                  <Button
                    variant="secondary"
                    size="lg"
                    className="w-2/4"
                    onClick={() =>
                      toggleModal(EModalType.ENABLE_TWO_FACTOR, "open")
                    }
                    disabled={me?.twoFactorEnabled}
                  >
                    {me?.twoFactorEnabled ? "Enabled" : "Enable 2FA"}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Overview;
