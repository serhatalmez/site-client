"use client";

import { twMerge } from "tailwind-merge";

import { Button } from "@/components/ui/button";
import type { IUser } from "@/features/user/types";
import DiscordIcon from "@/icons/discord.svg";
import SteamIcon from "@/icons/steam.svg";
import TwitterIcon from "@/icons/twitter.svg";
interface OverviewConnectAccountsProps {
  me: IUser;
}

const OverviewConnectAccounts: React.FC<OverviewConnectAccountsProps> = ({
  me,
}) => {
  const accounts = [
    {
      type: "Discord",
      icon: DiscordIcon,
      color: "#2B253B",
      secondaryColor: "#9C7BFF",
      buttonTextColor: "#000000",
      connected: Boolean(me.discordId),
      isActive: true,
      url: `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/discord`,
    },
    {
      type: "Twitter",
      icon: TwitterIcon,
      color: "#252B3B",
      secondaryColor: "#47A6FF",
      buttonTextColor: "#000000",
      connected: Boolean(me.twitterId),
      isActive: false,
      url: `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/twitter`,
    },
    {
      type: "Steam",
      icon: SteamIcon,
      color: "#13141B",
      secondaryColor: "#202430",
      buttonTextColor: "#FFFFFF",
      connected: true,
      isActive: true,
      url: `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/steam`,
    },
  ];

  return (
    <div className="flex size-full flex-col gap-6 rounded-lg bg-dark-2 p-6">
      <span className="text-sm font-semibold text-light-3">
        Connect Accounts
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
              <div className="flex items-center gap-3">
                <account.icon className="size-4 text-light-2" />
                <span className="text-sm font-semibold text-light-2">
                  {account.type}
                </span>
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
                  window.open(account.url, "_self")?.focus();
                }}
                disabled={account.connected || !account.isActive}
              >
                {account.connected ? "Connected" : "Connect"}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OverviewConnectAccounts;
