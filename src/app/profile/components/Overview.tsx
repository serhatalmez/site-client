import Image from "next/image";
import React from "react";

import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Icons } from "@/constants/icons";
import { useAppContext } from "@/contexts/AppContext";
import { useModalContext } from "@/contexts/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";
import { useProfileContext } from "@/contexts/ProfileContext";
import { commafy } from "@/utils/commafy";
import { Switch } from "@/components/ui/switch";

const Overview = () => {
  const { statistics, loading, error } = useProfileContext();
  const { volume, setVolume, me, logout, setUserSettings } = useAppContext();
  const { toggleModal } = useModalContext();

  const updateIsAnon = async (isAnon: boolean) => {
    setUserSettings({ isAnon });
  };

  return (
    <>
      {me && (
        <div className="flex flex-col gap-4">
          <div className="box-border flex flex-col items-center gap-4 p-4 border rounded-md size-full border-gray-secondary bg-gray-main">
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center justify-center gap-3">
                <Image
                  width={48}
                  height={48}
                  src={me.avatar}
                  alt="User Avatar"
                  className="rounded-full"
                />
                <span className="font-medium">{me.displayName}</span>
              </div>
              <Button
                variant="secondary"
                className="flex items-center gap-2 hover:text-red-500"
                onClick={logout}
                size="sm"
              >
                Log Out <Icons.Logout />
              </Button>
            </div>
            <div className="w-full h-px bg-gray-17" />
            <div className="flex items-center w-full gap-6">
              <div className="flex flex-col justify-between h-10 gap-1">
                <div className="text-sm text-white/50">Level</div>
                <div className="text-sm text-white">
                  {me.currentLevel.Level}
                </div>
              </div>
              <div className="flex flex-col justify-between h-10 gap-1">
                <div className="text-sm text-white/50">Rank</div>
                <div className="flex gap-1">
                  <Image
                    src={`/assets/img/levels/${me.currentLevel.Tier.toLowerCase()}.png`}
                    alt=""
                    width={20}
                    height={20}
                  />
                  <span className="text-sm text-white">
                    {me.currentLevel.Tier}
                  </span>
                </div>
              </div>
              <div className="flex flex-col justify-between w-full h-10 gap-1 ml-2">
                <div className="flex items-center gap-1 text-sm text-white/50">
                  <span>Progress</span>
                  <span className="text-xs text-white">
                    ({me.xp}/{me.nextLevel.XP} xp)
                  </span>
                </div>
                <div className="w-full h-2 rounded-md bg-white/20">
                  <div
                    className="h-full transition-all rounded-md bg-gold-main"
                    style={{ width: `${me.levelProgress}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="box-border flex flex-col items-center gap-4 p-4 border rounded-md size-full border-gray-secondary bg-gray-main">
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center justify-center gap-3">
                <span className="font-medium">Statistics</span>
              </div>
            </div>
            <div className="w-full h-px bg-gray-17" />
            <div className="flex w-full">
              {loading && (
                <span className="whitespace-nowrap">Loading statistics...</span>
              )}
              {error && <span>Error: {error}</span>}
              {statistics && !loading && (
                <div className="grid grid-cols-3 gap-4 size-full min-h-48">
                  <div className="flex flex-col items-center justify-center w-full px-6 py-4 border rounded-md border-gray-b bg-gray-secondary md:w-auto">
                    <span className="text-sm font-light text-white/50">
                      Rewards Claimed
                    </span>
                    <span className="flex items-center gap-1 text-lg font-semibold">
                      <Icons.Coin />
                      {commafy(statistics.rewardsClaimed)}
                    </span>
                  </div>
                  <div className="flex flex-col items-center justify-center w-full px-6 py-4 border rounded-md border-gray-b bg-gray-secondary md:w-auto">
                    <span className="text-sm font-light text-white/50">
                      Affiliate Revenue
                    </span>
                    <span className="flex items-center gap-1 text-lg font-semibold">
                      <Icons.Coin />
                      {commafy(statistics.affiliateRevenue)}
                    </span>
                  </div>
                  <div className="flex flex-col items-center justify-center w-full px-6 py-4 border rounded-md border-gray-b bg-gray-secondary md:w-auto">
                    <span className="text-sm font-light text-white/50">
                      Deposited
                    </span>
                    <span className="flex items-center gap-1 text-lg font-semibold">
                      <Icons.Coin />
                      {commafy(statistics.totalDeposited)}
                    </span>
                  </div>
                  <div className="flex flex-col items-center justify-center w-full px-6 py-4 border rounded-md border-gray-b bg-gray-secondary md:w-auto">
                    <span className="text-sm font-light text-white/50">
                      Biggest Win
                    </span>
                    <span className="flex items-center gap-1 text-lg font-semibold">
                      <Icons.Coin />
                      {commafy(statistics.biggestWin)}
                    </span>
                  </div>
                  <div className="flex flex-col items-center justify-center w-full px-6 py-4 border rounded-md border-gray-b bg-gray-secondary md:w-auto">
                    <span className="text-sm font-light text-white/50">
                      Wagered
                    </span>
                    <span className="flex items-center gap-1 text-lg font-semibold">
                      <Icons.Coin />
                      {commafy(statistics.totalWagered)}
                    </span>
                  </div>
                  <div className="flex flex-col items-center justify-center w-full px-6 py-4 border rounded-md border-gray-b bg-gray-secondary md:w-auto">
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
          <div className="box-border flex flex-col items-center gap-4 p-4 border rounded-md size-full border-gray-secondary bg-gray-main">
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center justify-center gap-3">
                <span className="font-medium">Account Settings</span>
              </div>
            </div>
            <div className="w-full h-px bg-gray-17" />
            <div className="flex flex-col items-center justify-center w-full gap-4">
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-3">
                  <span className="text-white/50">Overall Volume</span>
                </div>
                <div className="w-1/4">
                  <Slider
                    value={[volume * 100]}
                    max={100}
                    min={0}
                    step={1}
                    onValueChange={(value) => setVolume(value[0] / 100)}
                  />
                </div>
              </div>
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-3">
                  <span className="text-white/50">Anonymous Mode</span>
                </div>
                <div className="flex justify-end w-1/4">
                  <Switch
                    checked={me?.isAnon}
                    onCheckedChange={() => updateIsAnon(!me?.isAnon)}
                  />
                </div>
              </div>
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-3">
                  <span className="text-white/50">
                    Two Factor Authentication (2FA)
                  </span>
                </div>
                <div className="flex justify-end w-1/4">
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
