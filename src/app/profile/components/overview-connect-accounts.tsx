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
      type: "Steam",
      icon: SteamIcon,
      color: "#171a21",
      secondaryColor: "#ffffff",
      connected: true,
      isActive: true,
      url: `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/steam`,
    },
    {
      type: "Discord",
      icon: DiscordIcon,
      color: "#7289DA",
      secondaryColor: "#7289DA",
      connected: Boolean(me.discordId),
      isActive: true,
      url: `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/discord`,
    },
    {
      type: "Twitter",
      icon: TwitterIcon,
      color: "#000000",
      secondaryColor: "#ffffff",
      connected: Boolean(me.twitterId),
      isActive: false,
      url: `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/twitter`,
    },
  ];

  return (
    <div className="box-border flex size-full flex-col items-center gap-4 rounded-md border border-gray-secondary bg-gray-main p-4">
      <div className="flex w-full items-center justify-between">
        <div className="flex items-center justify-center gap-3">
          <span className="font-medium">Connect Accounts</span>
        </div>
      </div>
      <div className="bg-gray-17 h-px w-full" />
      <div className="flex w-full flex-col items-center justify-center gap-4">
        <div className="grid w-full grid-cols-3 gap-4 max-md:grid-cols-1">
          {accounts.map((account) => (
            <div
              className={twMerge(
                "flex items-center justify-between rounded-lg p-4 gap-2",
              )}
              key={account.type}
              style={{
                background: `linear-gradient(to right, ${account.color}30, transparent)`,
                border: `1px solid ${account.color}40`,
              }}
            >
              <div className="flex items-center gap-3">
                <account.icon
                  className="size-5 text-[#1DA1F2]"
                  style={{ color: account.secondaryColor }}
                />
                <span
                  className="text-sm font-medium"
                  style={{ color: account.secondaryColor }}
                >
                  {account.type}
                </span>
              </div>
              <Button
                variant="secondary"
                size="sm"
                className="w-36 border border-white/10 text-white/80 hover:scale-105 hover:text-white/100 hover:brightness-125"
                style={{
                  backgroundColor: `${account.color}70`,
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
