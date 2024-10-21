"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";
import { MdLogout } from "react-icons/md";
import { useForm } from "react-hook-form";

import { ProfileContextProvider } from "@/contexts/ProfileContext";
import { useAppContext } from "@/contexts/AppContext";

import { Modal } from "@/components/Modal";

import { Settings } from "@/components/Modals/UserProfile/Settings";
import { useModalContext } from "@/contexts/ModalContext/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";

import { Button } from "@/components/Button";
import { ITradeURLForm } from "@/features/user/types";
import { LevelArea } from "@/components/LevelArea";
import { Statistics } from "@/components/Modals/UserProfile/Statistics";

import GameTransactionTable from "./Tables/GameTransactionsTable";
import CashierTransactionTable from "./Tables/CashierTransactionsTable";

import {
  getCurrentRank,
  getLevelFromXP,
  getNextRank,
  getProgressPercentage,
  getNextTierXP,
} from "@/utils/level";

import "@/components/Modals/UserProfile/UserProfile.scss";
import { LevelBarCard } from "@/components/LevelBar/LevelBar";

const UserProfile = () => {
  const [selectedTabIndex, setSelectedTabIndex] = useState(0);

  const { me, logout, setUserSettings } = useAppContext();

  const { openedModals, toggleModal } = useModalContext();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { isSubmitting },
  } = useForm<ITradeURLForm>({
    defaultValues: {
      tradeUrl: me?.tradeUrl,
    },
  });

  const currentXP = me?.xp || 1;
  const level = getLevelFromXP(currentXP);
  const maxXP = getNextTierXP(currentXP);
  const progress = getProgressPercentage(currentXP);
  const currentRankname = getCurrentRank(currentXP) || "";
  const nextRankname = getNextRank(currentXP) || "";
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
      name: "STATISTICS",
      component: () => (
        <Statistics currentRankname={capitalizeFirstLetter(currentRankname)} />
      ),
    },
    {
      name: "TRANSACTIONS",
      component: () => <CashierTransactionTable />,
    },
    {
      name: "GAME BETS",
      component: () => <GameTransactionTable />,
    },
    { name: "SETTINGS", component: () => <Settings /> },
  ];

  const findMyTradeUrl = () => {
    window.open(
      "https://steamcommunity.com/id/me/tradeoffers/privacy#trade_offer_access_url",
      "_blank"
    );
  };

  const handleTabClick = (index: number) => {
    setSelectedTabIndex(index);
  };

  return (
    <Modal
      className="scoped-class-modal-player-profile"
      isOpen={openedModals.PROFILE === true}
      onClose={() => toggleModal(EModalType.PROFILE, "close")}
      title={"Profile"}
    >
      <ProfileContextProvider>
        <div className="profile-header">
          <div className="profile-userarea">
            <div className="user-pp">
              <Image
                width={100}
                height={100}
                src={me.avatar}
                alt="User Avatar"
              />
            </div>
            <div className="user-name-with-level">
              <span>{me.displayName}</span>
              <LevelArea level={level} />
            </div>
            <div className="logout" onClick={logout}>
              <span>LOG OUT</span>
              <MdLogout />
            </div>
          </div>

          <div className="profile-header-content">
            <div className="level-bar">
              <LevelBarCard
                progress={progress}
                rank={level}
                currentxp={me.xp}
                currentRankname={currentRankname}
                nextRankname={nextRankname}
                maxXP={maxXP}
              />
            </div>
            <div className="input-group gradient-border">
              <label className="gradient-border">Your Trade URL</label>
              <input
                type="text"
                placeholder="Enter your Steam Trade URL"
                {...register("tradeUrl")}
              />
            </div>

            <form className="buttons" onSubmit={handleSubmit(onSubmit)}>
              <Button
                type="primary"
                loading={isSubmitting}
                buttonType="submit"
                className={isSubmitting ? "" : "button-primary"}
                disabled={isSubmitting}
              >
                <span style={{ fontSize: "10px", fontWeight: 700 }}>
                  SET TRADE URL
                </span>
              </Button>
              <Button type="secondary" onClick={findMyTradeUrl}>
                <span style={{ color: "white", fontSize: "10px" }}>
                  FIND TRADE URL HERE
                </span>
              </Button>
            </form>
          </div>
        </div>
        <div className="splitter"></div>
        <ul className="profile-tabs">
          {tabs.map((tab, index) => (
            <li
              key={`tab-${index}`}
              className={selectedTabIndex === index ? "selected" : ""}
              onClick={() => handleTabClick(index)}
            >
              {tab.name}
            </li>
          ))}
        </ul>
        <div className="selected-tab-box">
          {tabs[selectedTabIndex].component()}
        </div>
      </ProfileContextProvider>
    </Modal>
  );
};

export { UserProfile };
