"use client";

import React, { useState } from "react";

import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import { ProfileContextProvider } from "@/contexts/ProfileContext";

import Bets from "./components/Bets";
import Overview from "./components/Overview";
import Safety from "./components/Safety";
import Transactions from "./components/Transactions";
import Verification from "./components/Verification";

const ProfilePage = () => {
  const [selectedTab, setSelectedTab] = useState("overview");

  return (
    <div className="relative flex w-full items-center justify-center py-4">
      <div className="main-padding w-full text-white">
        <div className="relative flex w-full flex-col gap-4">
          <div className="relative grid w-full grid-flow-row grid-cols-3 rounded-md border border-gray-secondary bg-gray-main text-white lg:flex lg:w-fit lg:gap-2 lg:p-1">
            <Button
              className="w-full gap-1.5"
              onClick={() => setSelectedTab("overview")}
              variant={selectedTab === "overview" ? "default" : "ghost"}
              size={"sm"}
            >
              <Icons.Eye />
              Overview
            </Button>
            <Button
              className="w-full gap-1.5"
              onClick={() => setSelectedTab("transactions")}
              variant={selectedTab === "transactions" ? "default" : "ghost"}
              size={"sm"}
            >
              <Icons.Rank />
              Transactions
            </Button>
            <Button
              className="w-full gap-1.5"
              onClick={() => setSelectedTab("bets")}
              variant={selectedTab === "bets" ? "default" : "ghost"}
              size={"sm"}
            >
              <Icons.Users />
              Bets
            </Button>
            <Button
              className="w-full gap-1.5"
              onClick={() => setSelectedTab("safety")}
              variant={selectedTab === "safety" ? "default" : "ghost"}
              size={"sm"}
            >
              <Icons.Users />
              User Safety
            </Button>
            <Button
              className="w-full gap-1.5"
              onClick={() => setSelectedTab("verification")}
              variant={selectedTab === "verification" ? "default" : "ghost"}
              size={"sm"}
            >
              <Icons.Users />
              Verification
            </Button>
          </div>
          <div className="w-full">
            {selectedTab === "overview" && <Overview />}
            {selectedTab === "transactions" && <Transactions />}
            {selectedTab === "bets" && <Bets />}
            {selectedTab === "safety" && <Safety />}
            {selectedTab === "verification" && <Verification />}
          </div>
        </div>
      </div>
    </div>
  );
};

const ProfilePageWrapper = () => {
  return (
    <ProfileContextProvider>
      <ProfilePage />
    </ProfileContextProvider>
  );
};

export default ProfilePageWrapper;
