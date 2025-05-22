"use client";

import { useMutation } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { FaLock } from "react-icons/fa";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { VolumeSliderSimple } from "@/components/volume-slider-simple";
import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";
import { setSettings } from "@/features/profile/domain";
import { soundManager } from "@/features/sound/sound-manager";
import type { IUser } from "@/features/user/types";
import { useModal } from "@/hooks/useModal";
import Anonymous from "@/icons/anonymous.svg";
import Hidden from "@/icons/hidden.svg";
import Link from "@/icons/link.svg";
import MuteIcon from "@/icons/mute.svg";
import User from "@/icons/user.svg";
import Volume from "@/icons/volume.svg";
import { cn } from "@/lib/utils";

interface OverviewSettingsProps {
  me: IUser;
}

const OverviewSettings: React.FC<OverviewSettingsProps> = ({ me }) => {
  const [tradeLink, setTradeLink] = useState("");
  const [usernameToSet, setUsernameToSet] = useState(me.username);
  const [volume, setVolume] = useState<number>(soundManager.getGlobalVolume());
  const [avatarToSet, setAvatarToSet] = useState("");
  const enableTwoFactorModal = useModal(EModalType.ENABLE_TWO_FACTOR);

  useEffect(() => {
    const updateVolume = () => setVolume(soundManager.getGlobalVolume());

    window.addEventListener("volumeChange", updateVolume);

    return () => window.removeEventListener("volumeChange", updateVolume);
  }, []);

  useEffect(() => {
    if (me) {
      setTradeLink(me.tradeUrl);
    }
  }, [me]);

  const setSettingsMutation = useMutation({
    mutationFn: setSettings,
    onSuccess: (res) => {
      if (!me || !res.data) return;
      useAppStore.setState({ me: { ...me, ...res.data } });
    },
  });

  const updateTradeUrl = () => {
    setSettingsMutation.mutate({
      tradeUrl: tradeLink,
    });
  };

  const updateIsAnon = (isAnon: boolean) => {
    setSettingsMutation.mutate({
      isAnon,
    });
  };

  const updateIsPrivate = (isPrivate: boolean) => {
    setSettingsMutation.mutate({
      isPrivate,
    });
  };

  const findMyTradeUrl = () => {
    window.open(
      "https://steamcommunity.com/id/me/tradeoffers/privacy#trade_offer_access_url",
      "_blank",
    );
  };

  return (
    <div className="flex size-full flex-col gap-8 rounded-lg bg-dark-2 p-6 pb-12">
      <span className="text-sm font-semibold text-light-3">
        Account Settings
      </span>
      <div className="flex w-full flex-col gap-8">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <User className="size-5 text-light-2" />
            <span className="text-sm font-semibold text-light-2">
              Edit Profile
            </span>
          </div>
          <div className="flex w-full flex-row items-start gap-4">
            {/* <div className="flex w-fit flex-col gap-4">
              <span className="text-xs font-semibold text-light-3">Avatar</span>
              <div className="flex items-center gap-2.5">
                <Image
                  src={me.avatar}
                  alt="avatar"
                  width={48}
                  height={48}
                  className="rounded"
                />
                <Button
                  variant="secondary"
                  size="sm"
                  className="h-full px-6 py-3 text-light-4"
                  // TODO IMPLEMENT UPLOAD AVATAR
                >
                  Upload Photo
                </Button>
              </div>
            </div> */}
            <div className="flex w-full flex-col gap-4">
              <span className="text-xs font-semibold text-light-3">
                Username
              </span>
              <div className="flex items-center gap-2.5">
                <Input
                  className="h-12 w-full font-semibold text-light-3 placeholder:text-light-5"
                  onChange={(e) => setUsernameToSet(e.target.value)}
                  value={usernameToSet}
                  placeholder="Enter your username"
                />
                <Button
                  variant="green"
                  size="sm"
                  className="h-full px-6 py-3"
                  // TODO IMPLEMENT CHANGE USERNAME
                >
                  Change Username
                </Button>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Link className="size-5 text-light-2" />
              <span className="text-sm font-semibold text-light-2">
                Trade URL
              </span>
            </div>
            <span
              className="cursor-pointer text-xs font-semibold text-light-5 underline transition-colors hover:text-light-4"
              onClick={findMyTradeUrl}
            >
              FIND YOUR TRADE LINK HERE
            </span>
          </div>
          <div className="flex w-full items-center gap-4">
            <div className="flex w-full items-center gap-3">
              <Input
                className="h-12 w-full font-semibold text-light-3 placeholder:text-light-5"
                onChange={(e) => setTradeLink(e.target.value)}
                value={tradeLink}
                placeholder="Enter your trade URL"
              />
              <Button
                variant="secondary"
                size="sm"
                className="h-full px-6 py-3"
                onClick={updateTradeUrl}
              >
                Save
              </Button>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-6 rounded-lg bg-dark-1 p-6">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <Volume className="size-5 text-light-2" />
                <span className="text-sm font-semibold text-light-2">
                  Overall Volume
                </span>
              </div>
              <span className="text-[10px] font-semibold text-light-4">
                Adjust the overall volume of the site
              </span>
            </div>
            <div className="flex w-1/3 items-center gap-3">
              <MuteIcon className="!size-4 text-light-2" />
              <VolumeSliderSimple className="!h-px" />
              <span className="text-sm font-semibold tabular-nums text-light-2">
                {Math.round(volume * 100)}%
              </span>
            </div>
          </div>
          <div
            className={cn(
              "flex items-center justify-between gap-6 border-2 border-transparent rounded-lg bg-dark-1 p-6",
              me?.isAnon && "bg-[#342D1B] border-white/10",
            )}
          >
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <Anonymous className="size-5 text-light-2" />
                <span className="text-sm font-semibold text-light-2">
                  Anonymous Mode
                </span>
              </div>
              <span className="text-[10px] font-semibold text-light-4">
                Hide your site activity from other users
              </span>
            </div>
            <div className="flex w-1/3 items-center justify-end gap-3">
              <Switch
                checked={me?.isAnon}
                size={"sm"}
                onCheckedChange={() => updateIsAnon(!me?.isAnon)}
              />
            </div>
          </div>
          <div
            className={cn(
              "flex items-center justify-between gap-6 border-2 border-transparent rounded-lg bg-dark-1 p-6",
              me?.isPrivate && "bg-[#342D1B] border-white/10",
            )}
          >
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <Hidden className="size-5 text-light-2" />
                <span className="text-sm font-semibold text-light-2">
                  Hidden Numbers Mode
                </span>
              </div>
              <span className="text-[10px] font-semibold text-light-4">
                Hide your site activity from other users
              </span>
            </div>
            <div className="flex w-1/3 items-center justify-end gap-3">
              <Switch
                checked={me?.isPrivate}
                size={"sm"}
                onCheckedChange={() => updateIsPrivate(!me?.isPrivate)}
              />
            </div>
          </div>
          <div className="flex items-center justify-between gap-6 rounded-lg bg-dark-1 p-6">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <FaLock className="size-3.5 text-light-2" />
                <span className="text-sm font-semibold text-light-2">
                  Two Factor Authentication
                </span>
              </div>
              <span className="text-[10px] font-semibold text-light-4">
                Increase your accounts security by enabling 2FA
              </span>
            </div>
            <div className="flex w-1/3 items-center justify-end gap-3">
              <Button
                variant="green"
                size="lg"
                className="px-6"
                onClick={enableTwoFactorModal.openModal}
                disabled={me?.twoFactorEnabled}
              >
                {me?.twoFactorEnabled ? "Enabled" : "Enable"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OverviewSettings;
