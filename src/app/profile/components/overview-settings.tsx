"use client";
import { i18n } from "@lingui/core";
import { t } from "@lingui/core/macro";
import { Trans } from "@lingui/react/macro";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { FaLock } from "react-icons/fa";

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
import {
  getClientSeedPair,
  patchClientSeed,
} from "@/features/fairness/domains";
import { EModalType } from "@/features/modal/types";
import { changeUsername, setSettings } from "@/features/profile/domain";
import type { OverviewItemProps } from "@/features/profile/types";
import { soundManager } from "@/features/sound/sound-manager";
import { useModal } from "@/hooks/useModal";
import Anonymous from "@/icons/anonymous.svg";
import Hidden from "@/icons/hidden.svg";
import InfoFilled from "@/icons/info_filled.svg";
import Link from "@/icons/link.svg";
import MuteIcon from "@/icons/mute.svg";
import User from "@/icons/user.svg";
import Volume from "@/icons/volume.svg";

import ProfileButtonItem from "./profile-button-item";

const OverviewSettings: React.FC<OverviewItemProps> = ({ me }) => {
  const [tradeLink, setTradeLink] = useState("");
  const [usernameToSet, setUsernameToSet] = useState(me.username);
  const [volume, setVolume] = useState<number>(soundManager.getGlobalVolume());
  const enableTwoFactorModal = useModal(EModalType.ENABLE_TWO_FACTOR);
  const resetPasswordModal = useModal(EModalType.PASSWORD_RESET);

  const { data: seedPair } = useQuery({
    queryKey: [],
    queryFn: getClientSeedPair,
    enabled: !!me,
  });

  const [clientSeed, setClientSeed] = useState(
    seedPair?.data?.currentSeed.clientSeed || "",
  );

  useEffect(() => {
    const updateVolume = () => setVolume(soundManager.getGlobalVolume());

    window.addEventListener("volumeChange", updateVolume);

    return () => window.removeEventListener("volumeChange", updateVolume);
  }, []);

  useEffect(() => {
    if (me && me.tradeUrl && me.tradeUrl.length > 0) {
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

  const changeUsernameMutation = useMutation({
    mutationFn: changeUsername,
    onSuccess: (res) => {
      if (!me || !res.data) return;
      useAppStore.setState({ me: { ...me, username: res.data } });
    },
  });

  const changeClientSeed = useMutation({
    mutationFn: patchClientSeed,
    onSuccess: (res) => {
      setClientSeed(res.data?.currentSeed.clientSeed || "");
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

  const updateUsername = () => {
    changeUsernameMutation.mutate(usernameToSet);
  };

  const findMyTradeUrl = () => {
    window.open(
      "https://steamcommunity.com/id/me/tradeoffers/privacy#trade_offer_access_url",
      "_blank",
    );
  };

  return (
    <div className="flex size-full flex-col gap-4">
      <span className="text-xs font-semibold text-light-4">
        <Trans id="account.settings">Account Settings</Trans>
      </span>
      <div className="flex w-full flex-col gap-6">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-light-3">
              <Trans id="username">Username</Trans>
            </span>
            <TooltipProvider delayDuration={0}>
              <Tooltip>
                <TooltipTrigger>
                  <InfoFilled className="size-3 text-light-4" />
                </TooltipTrigger>
                <TooltipContent>
                  <p>
                    <Trans id="username.change.info">
                      You can change your username only once every 14 days.
                    </Trans>
                  </p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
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
              {/* <span className="text-xs font-semibold text-light-3">
                Username
              </span> */}
              <div className="flex items-center gap-2.5">
                <Input
                  variant={"secondary"}
                  className="h-12 w-full font-semibold"
                  onChange={(e) => setUsernameToSet(e.target.value)}
                  value={usernameToSet}
                  placeholder={i18n._(
                    t({
                      id: "username.placeholder",
                      message: "Enter your username",
                    }),
                  )}
                  error={
                    usernameToSet.length < 6 || usernameToSet.length > 20
                      ? "Username must be between 6 and 20 characters"
                      : ""
                  }
                />
                <Button
                  variant="white"
                  size="sm"
                  className="h-full px-6 py-3 font-semibold max-md:w-full"
                  onClick={updateUsername}
                >
                  <Trans id="username.change">Change Username</Trans>
                </Button>
              </div>
              {/* <Button
                onClick={() => resetPasswordModal.openModal()}
                size={"sm"}
                className="h-full px-6 py-3 max-md:w-full"
              >
                Change Password
              </Button> */}
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Link className="size-4 text-light-3" />
              <span className="text-sm font-semibold text-light-3">
                <Trans id="trade.url">Trade URL</Trans>
              </span>
            </div>
            <span
              className="cursor-pointer text-xs font-semibold text-light-4 underline transition-colors hover:text-light-4"
              onClick={findMyTradeUrl}
            >
              <Trans id="trade.link.find">FIND YOUR TRADE LINK HERE</Trans>
            </span>
          </div>
          <div className="flex w-full items-center gap-4">
            <div className="flex w-full items-center gap-3">
              <Input
                variant={"secondary"}
                className="h-12 w-full font-semibold text-light-3"
                onChange={(e) => setTradeLink(e.target.value)}
                value={tradeLink}
                placeholder={i18n._(
                  t({
                    id: "trade.url.placeholder",
                    message: "Enter your trade URL",
                  }),
                )}
              />
              <Button
                variant="white"
                size="sm"
                className="h-full px-6 py-3 font-semibold"
                onClick={updateTradeUrl}
              >
                <Trans id="trade.link.save">Save</Trans>
              </Button>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-light-3">
              <Trans id="client.seed">Client Seed</Trans>
            </span>
          </div>
          <div className="flex w-full items-center gap-4">
            <div className="flex w-full items-center gap-3">
              <Input
                variant={"secondary"}
                className="h-12 w-full font-semibold"
                onChange={(e) => setClientSeed(e.target.value)}
                value={clientSeed}
                placeholder={i18n._(
                  t({
                    id: "client.seed.placeholder",
                    message: "Enter your client seed",
                  }),
                )}
              />
              <Button
                variant="white"
                size="sm"
                className="h-full px-6 py-3 font-semibold"
                onClick={() => {
                  changeClientSeed.mutate(clientSeed);
                }}
              >
                <Trans id="client.seed.save">Save</Trans>
              </Button>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4 mt-4">
          <span className="text-xs font-semibold text-light-4">
            <Trans id="account.platform.settings">Platform Settings</Trans>
          </span>
          <div className="flex flex-col gap-2">
            <ProfileButtonItem
              title={<Trans id="volume.overall">Overall Volume</Trans>}
              description={
                <Trans id="volume.overall.description">
                  Adjust the overall volume of the site
                </Trans>
              }
              icon={<Volume className="size-4 text-light-2" />}
              content={
                <div className="flex items-center w-full gap-3">
                  <MuteIcon className="!size-[18px] text-light-3" />
                  <VolumeSliderSimple className="!h-px" />
                  <span className="text-sm font-semibold tabular-nums text-light-3">
                    {Math.round(volume * 100)}%
                  </span>
                </div>
              }
              isActive={false}
            />
            <ProfileButtonItem
              title={<Trans id="anonymous.mode">Anonymous Mode</Trans>}
              description={
                <Trans id="anonymous.mode.description">
                  Hide your site activity from other users
                </Trans>
              }
              icon={<Anonymous className="size-4 text-light-2" />}
              content={
                <Switch
                  checked={me?.isAnon}
                  size={"sm"}
                  onCheckedChange={() => updateIsAnon(!me?.isAnon)}
                />
              }
              isActive={me?.isAnon}
            />
            <ProfileButtonItem
              title={
                <Trans id="hidden.numbers.mode">Hidden Numbers Mode</Trans>
              }
              description={
                <Trans id="hidden.numbers.mode.description">
                  Hide your site activity from other users
                </Trans>
              }
              icon={<Hidden className="size-4 text-light-2" />}
              content={
                <Switch
                  checked={me?.isPrivate}
                  size={"sm"}
                  onCheckedChange={() => updateIsPrivate(!me?.isPrivate)}
                />
              }
              isActive={me?.isPrivate}
            />
            <ProfileButtonItem
              title={
                <Trans id="two.factor.authentication">
                  Two Factor Authentication
                </Trans>
              }
              description={
                <Trans id="two.factor.authentication.description">
                  Increase your accounts security by enabling 2FA
                </Trans>
              }
              icon={<FaLock className="size-4 text-light-2" />}
              contentClassName="max-md:w-full"
              className="max-md:flex-col max-md:items-start"
              content={
                <Button
                  variant="green"
                  size="sm"
                  className="px-6 py-5 font-semibold"
                  onClick={enableTwoFactorModal.openModal}
                  disabled={me?.twoFactorEnabled}
                >
                  {me?.twoFactorEnabled ? (
                    <Trans id="2fa-enabled">2FA Enabled</Trans>
                  ) : (
                    <Trans id="enable-2fa">Enable 2FA</Trans>
                  )}
                </Button>
              }
              isActive={false}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default OverviewSettings;
