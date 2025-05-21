"use client";

import { useMutation } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { FaQuestionCircle } from "react-icons/fa";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { VolumeSliderSimple } from "@/components/volume-slider-simple";
import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";
import { setUserSettings } from "@/features/user/domain";
import type { IUser } from "@/features/user/types";
import { useModal } from "@/hooks/useModal";
import Info from "@/icons/info.svg";

interface OverviewSettingsProps {
  me: IUser;
}

const OverviewSettings: React.FC<OverviewSettingsProps> = ({ me }) => {
  const [tradeLink, setTradeLink] = useState("");

  const enableTwoFactorModal = useModal(EModalType.ENABLE_TWO_FACTOR);

  const changeUsernameModal = useModal(EModalType.CHANGE_USERNAME);

  useEffect(() => {
    if (me) {
      setTradeLink(me.tradeUrl);
    }
  }, [me]);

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

  // const handleVolumeChange = (value: number[]) => {
  //   const newVolume = value[0] / 100;
  //   setVolume(newVolume);
  //   soundManager.setGlobalVolume(newVolume);

  //   window.dispatchEvent(new Event("volumeChange"));
  // };

  return (
    <div className="box-border flex size-full flex-col items-center gap-4 rounded-md border border-dark-1 bg-dark-2 p-4">
      <div className="flex w-full items-center justify-between">
        <div className="flex items-center justify-center gap-3">
          <span className="font-medium">Account Settings</span>
        </div>
      </div>
      <div className="h-px w-full bg-gray-b" />
      <div className="flex w-full flex-col items-center justify-center gap-4">
        <div className="flex h-8 w-full items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="flex flex-col text-white/50">
              Trade URL
              <span
                className="text-sm text-white/25 underline hover:cursor-pointer hover:text-yellow-2"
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
          <div className="flex items-center gap-2">
            <span className="text-white/50">Overall Volume</span>
            <TooltipProvider key={"overall-volume"} delayDuration={200}>
              <Tooltip>
                <TooltipTrigger>
                  <Info className="size-4 text-light-3" />
                </TooltipTrigger>
                <TooltipContent className="text-white">
                  <p>Overall volume is the volume of all sounds in the site.</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
          <div className="w-1/4">
            <VolumeSliderSimple />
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
            <span className="text-white/50">Hidden Numbers Mode</span>
            <TooltipProvider key={"overall-volume"} delayDuration={200}>
              <Tooltip>
                <TooltipTrigger>
                  <FaQuestionCircle className="size-3 rounded-full text-light-3" />
                </TooltipTrigger>
                <TooltipContent className="text-white">
                  <p>Hide your numbers that you have in your profile modal.</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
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
            <span className="text-white/50">Change Username</span>
          </div>
          <div className="flex w-1/4 justify-end">
            <Button
              variant="secondary"
              size="lg"
              className="w-2/4"
              onClick={changeUsernameModal.openModal}
            >
              Change
            </Button>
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
              onClick={enableTwoFactorModal.openModal}
              disabled={me?.twoFactorEnabled}
            >
              {me?.twoFactorEnabled ? "Enabled" : "Enable 2FA"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OverviewSettings;
