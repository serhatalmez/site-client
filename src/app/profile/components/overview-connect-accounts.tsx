"use client";

import { Trans } from "@lingui/react/macro";
import { twMerge } from "tailwind-merge";

import { Button } from "@/components/ui/button";
import { EModalType } from "@/features/modal/types";
import type { OverviewItemProps } from "@/features/profile/types";
import { useModal } from "@/hooks/useModal";
import DiscordIcon from "@/icons/discord.svg";
import GoogleIcon from "@/icons/google.svg";
import CSGoldIcon from "@/icons/logo-simple.svg";
import SteamIcon from "@/icons/steam.svg";

const OverviewConnectAccounts: React.FC<OverviewItemProps> = ({ me }) => {
  const csgoldLinkModal = useModal(EModalType.CSGOLD_LINK);

  const accounts = [
    {
      type: "Discord",
      icon: DiscordIcon,
      color: "#2B253B",
      secondaryColor: "#9C7BFF",
      buttonTextColor: "#13141B",
      connected: Boolean(me.discordId),
      isActive: true,
      url: `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth?provider=DISCORD`,
    },
    {
      type: "Google",
      icon: GoogleIcon,
      color: "#3b2525",
      secondaryColor: "#ff7b7b",
      buttonTextColor: "#000000",
      connected: Boolean(me.googleId),
      isActive: true,
      url: `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth?provider=GOOGLE`,
    },
    {
      type: "Steam",
      icon: SteamIcon,
      color: "#13141B",
      secondaryColor: "#202430",
      buttonTextColor: "#5A6071",
      connected: Boolean(me.steamId),
      isActive: true,
      url: `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth?provider=STEAM`,
    },
    {
      type: "CSGold",
      icon: CSGoldIcon,
      color: "#4A3D13",
      secondaryColor: "#FFC91A",
      buttonTextColor: "#000000",
      connected: Boolean(me.email && me.hasPassword),
      isActive: true,
      url: "",
    },
  ];

  return (
    <div className="flex size-full flex-col gap-6 rounded-lg bg-dark-2 p-6">
      <span className="text-sm font-semibold text-light-3">
        <Trans id="profile.connectAccounts">Connect Accounts</Trans>
      </span>
      <div className="flex w-full flex-col items-center justify-center gap-4">
        <div className="grid w-full grid-cols-1 gap-4 max-md:grid-cols-1">
          {accounts.map((account) => (
            <div
              className={twMerge(
                "flex items-center justify-between rounded-lg p-4 gap-4 pl-6",
              )}
              key={account.type}
              style={{
                background: account.color,
              }}
            >
              <div className="flex items-center gap-3 text-light-2">
                <account.icon className="size-4" />
                <span className="text-sm font-semibold">{account.type}</span>
              </div>
              <Button
                variant="secondary"
                size="sm"
                className="px-4 text-dark-4"
                style={{
                  backgroundColor: `${account.secondaryColor}`,
                  color: `${account.buttonTextColor}`,
                }}
                onClick={() => {
                  if (account.type !== "CSGold") {
                    window.open(account.url, "_self")?.focus();
                  }

                  csgoldLinkModal.openModal({
                    isLinkingWithEmail: Boolean(me.email),
                  });
                }}
                disabled={account.connected || !account.isActive}
              >
                {account.connected ? (
                  <Trans id="profile.connected">Connected</Trans>
                ) : (
                  <Trans id="profile.connect">Connect</Trans>
                )}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OverviewConnectAccounts;
