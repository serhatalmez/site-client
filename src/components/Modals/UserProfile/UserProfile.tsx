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
    { name: "DAILY CASES", component: () => <div>Daily Cases Content</div> },
    { name: "STATISTICS", component: () => <div>Statistics Content</div> },
    {
      name: "TRANSACTIONS",
      component: () => (
        <CashierTransactionTable endpoint="/user/me/transactions/cashier" />
      ),
    },
    {
      name: "GAME BETS",
      component: () => (
        <GameTransactionTable endpoint="/user/me/transactions/games" />
      ),
    },
    { name: "SETTINGS", component: () => <div>Settings Content</div> },
  ];

  const findMyTradeUrl = () => {
    // open blank page to find trade url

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
    </Modal>
  );
};

export { UserProfile };
