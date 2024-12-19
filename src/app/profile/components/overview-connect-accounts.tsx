"use client";

import { twMerge } from "tailwind-merge";

import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";

const accounts = [
  {
    type: "Steam",
    icon: Icons.Steam,
    color: "#171a21",
    secondaryColor: "#ffffff",
    connected: false,
  },
  {
    type: "Discord",
    icon: Icons.Discord,
    color: "#7289DA",
    secondaryColor: "#7289DA",
    connected: true,
  },
  {
    type: "Twitter",
    icon: Icons.Twitter,
    color: "#000000",
    secondaryColor: "#ffffff",
    connected: false,
  },
];

const overviewConnectAccounts = () => {
  return (
    <div className="box-border flex size-full flex-col items-center gap-4 rounded-md border border-gray-secondary bg-dark-secondary p-4">
      <div className="flex w-full items-center justify-between">
        <div className="flex items-center justify-center gap-3">
          <span className="font-medium">Connect Accounts</span>
        </div>
      </div>
      <div className="h-px w-full bg-gray-b" />
      <div className="flex w-full flex-col items-center justify-center gap-4">
        <div className="grid w-full grid-cols-1 gap-4 lg:grid-cols-3">
          {accounts.map((account) => (
            <div
              className={twMerge(
                "flex items-center justify-between rounded-lg p-4",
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
                disabled={account.connected}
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

export default overviewConnectAccounts;
