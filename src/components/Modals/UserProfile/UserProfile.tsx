"use client";

import React, { useEffect, useState } from "react";
import { MdLogout } from "react-icons/md";
import { useForm } from "react-hook-form";

import { Modal } from "@/components/Modal";
import { UserArea } from "@/components/UserArea";
import { useAppContext } from "@/contexts/AppContext";

import "@/components/Modals/UserProfile/UserProfile.scss";
import { Button } from "@/components/Button";
import { ITradeURLForm } from "@/features/user/types";
import GameTransactionTable from "./GameTransactionsTable";
import CashierTransactionTable from "./CashierTransactionsTable";
import { ProfileContextProvider } from "@/contexts/UserContext/UserContext";
import StatisticsContent from "./Statics";

const UserProfile = () => {
  const [selectedTabIndex, setSelectedTabIndex] = useState(0);

  const { me, openedModals, toggleModal, logout, setUserSettings } =
    useAppContext();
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

  const tabs = [
    { name: "STATISTICS", component: () => <StatisticsContent /> },
    {
      name: "TRANSACTIONS",
      component: () => <CashierTransactionTable />,
    },
    {
      name: "GAME BETS",
      component: () => <GameTransactionTable />,
    },
    { name: "SETTINGS", component: () => <div>Settings Content</div> },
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
      isOpen={openedModals["PROFILE"] === true}
      onClose={() => toggleModal("PROFILE", "close")}
    >
      <ProfileContextProvider>
        <div className="profile-header">
          <div className="profile-userarea">
            <UserArea userData={me} triggerable={false} />
            <div className="logout" onClick={logout}>
              <span>LOG OUT</span>
              <MdLogout />
            </div>
          </div>

          <div className="profile-header-content">
            <h3>PROFILE</h3>

            <div className="input-group gradient-border">
              <label className="gradient-border">Your Trade URL</label>
              <input
                type="text"
                placeholder="Enter your Steam Trade URL"
                {...register("tradeUrl")}
              />
            </div>

            <form className="buttons" onSubmit={handleSubmit(onSubmit)}>
              <Button onClick={findMyTradeUrl}>
                <span>Find Trade URL Here</span>
              </Button>

              <Button
                loading={isSubmitting}
                buttonType="submit"
                className={isSubmitting ? "" : "button-primary"}
                disabled={isSubmitting}
              >
                Set Trade URL
              </Button>
            </form>
          </div>
        </div>
        <div className="Splitter"></div>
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

        {tabs[selectedTabIndex].component()}
      </ProfileContextProvider>
    </Modal>
  );
};

export { UserProfile };
