"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { twMerge } from "tailwind-merge";

import { LevelArea } from "@/components/LevelArea";
import { LevelBarCard } from "@/components/LevelBar/LevelBar";
import { Modal } from "@/components/Modal";
import { Settings } from "@/components/Modals/UserProfile/Settings";
import { Statistics } from "@/components/Modals/UserProfile/Statistics";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Icons } from "@/constants/icons";
import { useAppContext } from "@/contexts/AppContext";
import { EModalType } from "@/contexts/ModalContext/constants";
import { useModalContext } from "@/contexts/ModalContext/ModalContext";
import { ProfileContextProvider } from "@/contexts/ProfileContext";
import type { ITradeURLForm } from "@/features/user/types";

import CashierTransactionTable from "./Tables/CashierTransactionsTable";
import GameTransactionTable from "./Tables/GameTransactionsTable";

const UserProfile = () => {
  const [selectedTabIndex, setSelectedTabIndex] = useState(0);

  const { me, logout, setUserSettings } = useAppContext();

  const { openedModals, toggleModal } = useModalContext();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { isSubmitting, isDirty },
  } = useForm<ITradeURLForm>({
    defaultValues: {
      tradeUrl: me?.tradeUrl,
    },
  });

  useEffect(() => {
    if (!me) return;

    setValue("tradeUrl", me?.tradeUrl);
  }, [me, setValue]);

  if (!me) return null;

  const onSubmit = async (data: ITradeURLForm) => {
    await setUserSettings({
      tradeUrl: data.tradeUrl,
    });
  };

  const capitalizeFirstLetter = (string: string) => {
    return string.charAt(0).toUpperCase() + string.slice(1);
  };

  const tabs = [
    {
      name: "Statistics",
      component: () => (
        <Statistics
          currentRankname={capitalizeFirstLetter(me.currentLevel.Tier)}
        />
      ),
    },
    {
      name: "Transactions",
      component: () => <CashierTransactionTable />,
    },
    {
      name: "Game Bets",
      component: () => <GameTransactionTable />,
    },
    { name: "Settings", component: () => <Settings /> },
  ];

  const findMyTradeUrl = () => {
    window.open(
      "https://steamcommunity.com/id/me/tradeoffers/privacy#trade_offer_access_url",
      "_blank",
    );
  };

  const handleTabClick = (index: number) => {
    setSelectedTabIndex(index);
  };

  return (
    <Modal
      isOpen={openedModals.PROFILE === true}
      onClose={() => toggleModal(EModalType.PROFILE, "close")}
      title="Profile"
    >
      <ProfileContextProvider>
        <div className="flex items-center justify-between p-4">
          <div className="flex flex-col items-center">
            <Image
              width={100}
              height={100}
              src={me.avatar}
              alt="User Avatar"
              className="rounded-md"
            />

            <div className="mt-2 flex items-center justify-center gap-2">
              <span className="font-medium">{me.displayName}</span>
              <LevelArea level={me.currentLevel.Level} />
            </div>
            <Button
              variant="secondary"
              className="mt-2 flex items-center gap-2 hover:text-red-500"
              onClick={logout}
              size="sm"
            >
              Log Out <Icons.Logout />
            </Button>
          </div>

          <div className="w-full pl-4 md:pl-8">
            <div className="mb-2">
              <LevelBarCard
                progress={me.levelProgress}
                rank={me.currentLevel.Level}
                currentxp={me.xp}
                currentRankname={me.currentLevel.Tier.toLowerCase()}
                nextRankname={me.nextLevel.Tier.toLowerCase()}
                maxXP={me.nextLevel.XP}
              />
            </div>
            <div className="mb-2">
              <Input
                inputSize="lg"
                type="text"
                placeholder="Trade URL"
                {...register("tradeUrl")}
              />
            </div>

            <form
              className="flex justify-between"
              onSubmit={handleSubmit(onSubmit)}
            >
              <Button
                variant="secondary"
                className="px-2"
                onClick={findMyTradeUrl}
              >
                Find Your Trade URL
              </Button>
              <Button
                className="px-2"
                loading={isSubmitting}
                disabled={!isDirty}
                shadows={"gold"}
              >
                Set Trade URL
              </Button>
            </form>
          </div>
        </div>
        <ul className="flex items-center justify-center gap-6 md:gap-12">
          {tabs.map((tab, index) => (
            <li
              key={`tab-${index}`}
              className={twMerge(
                "cursor-pointer",
                selectedTabIndex === index
                  ? "border-b-2 !border-gold-main text-gold-main"
                  : "text-white/50",
              )}
              onClick={() => handleTabClick(index)}
            >
              {tab.name}
            </li>
          ))}
        </ul>
        <div className="mx-auto w-full py-4">
          {tabs[selectedTabIndex].component()}
        </div>
      </ProfileContextProvider>
    </Modal>
  );
};

export { UserProfile };
