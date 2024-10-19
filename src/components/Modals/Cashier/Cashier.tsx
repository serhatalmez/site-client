"use client";

import "@/components/Modals/Cashier/Cashier.scss";
import { useEffect, useState } from "react";
import { Modal } from "@/components/Modal";
import { useModalContext } from "@/contexts/ModalContext/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";
import { Button } from "@/components/Button";
import { ProviderCard } from "./Components";
import { useRouter } from "next/navigation";
import { makeSkinsbackDeposit } from "@/features/skinsback/domains";
import Image from "next/image";
import { useWalletContext } from "@/contexts/WalletContext/WalletContext";
import { IWalletMethods } from "@/contexts/WalletContext/types";

const Cashier = () => {
  const { openedModals, toggleModal, data } = useModalContext();
  const { methods, getCryptoAddressForMethod, makeSkinsbackDeposit } = useWalletContext();
  const router = useRouter();

  const handleCryptoProvider = async (method: IWalletMethods) => {
    const cryptoAddress = await getCryptoAddressForMethod(method);
    if (data.CASHIER?.type === "DEPOSIT") {
      toggleModal(EModalType.CRYPTO, "open", { type: data.CASHIER?.type, method, cryptoAddress });
      return;
    } else if (data.CASHIER?.type === "WITHDRAW") {
      toggleModal(EModalType.CRYPTO, "open", { type: data.CASHIER?.type, method, cryptoAddress });
      return;
    }
  };

  const handleSkinsProvider = async (method: IWalletMethods) => {
    toggleModal(EModalType.CASHIER, "close");
    if (data.CASHIER?.type === "DEPOSIT") {
      const data = await makeSkinsbackDeposit();
      window.open(data.data.url, "_blank");
    } else {
      router.push(`/withdraw/skins`);
    }
  }

  return (
    <Modal
      className="scoped-class-modal-enable-cashier"
      isOpen={openedModals.CASHIER === true}
      onClose={() => toggleModal(EModalType.CASHIER, "close")}
      showHeader={false}
    >
      <div className="cashier-modal-content">
        <div className="cashier-header">
          <div className="icon-wrapper">
            <Image
              src="/assets/img/modal/cashier/wallet.png"
              alt="Chips Icon"
              width={22}
              height={18}
            />
            <span>WALLET</span>
          </div>
          <div className="header-buttons">
            <Button
              className="cashier-button"
              onClick={() => toggleModal(EModalType.CASHIER, "open", { type: "DEPOSIT" })}
            >
              <span
                className={data.CASHIER?.type === "DEPOSIT" && "active" || ""}
              >DEPOSIT</span>
            </Button>
            <Button
              className="cashier-button"
              onClick={() => toggleModal(EModalType.CASHIER, "open", { type: "WITHDRAW" })}
            >
              <span
                className={data.CASHIER?.type === "WITHDRAW" && "active" || ""}
              >WITHDRAW</span>
            </Button>
          </div>
        </div>
        <div className="providers-wrapper">
          <div className="cashier-provider">
            <span>STEAM SKINS</span>
            <div className="provider-items">
              {methods.map((method) => {
                if (method.providerKey === "STEAM") {
                  return (
                    <ProviderCard
                      key={method.id}
                      logo={method.icon}
                      name={method.name}
                      description={"Skinsback"}
                      multiplier={1}
                      color="#FFFFFF"
                      disabled={method.disabledCashierMethods.includes(data.CASHIER?.type)}
                      onClick={() => handleSkinsProvider(method)}
                    />
                  );
                }
              })}
            </div>
          </div>
          <div className="cashier-provider">
            <span>FIAT CURRENCY</span>
            <div className="provider-items">
              {methods.map((method) => {
                if (method.providerKey === "FIAT") {
                  return (
                    <ProviderCard
                      key={method.id}
                      logo={method.icon}
                      name={method.name}
                      description=""
                      multiplier={1}
                      color="#FFFFFF"
                      disabled={method.disabledCashierMethods.includes(data.CASHIER?.type)}
                      onClick={() => handleSkinsProvider(method)}
                    />
                  );
                }
              })}
            </div>
          </div>
          <div className="cashier-provider">
            <span>CRYPTOCURRENCIES</span>
            <div className="provider-items">
              {methods.map((method) => {
                if (method.providerKey === "CRYPTO") {
                  return (
                    <ProviderCard
                      key={method.id}
                      logo={method.icon}
                      name={method.name}
                      description=""
                      multiplier={1}
                      color="#FFFFFF"
                      disabled={method.disabledCashierMethods.includes(data.CASHIER?.type)}
                      onClick={() => handleCryptoProvider(method)}
                    />
                  );
                }
              })}
            </div>
          </div>
        </div>
        {data.CASHIER?.type === "DEPOSIT" && (
          <div className="cashier-input-wrapper">
            <input
              type="text"
              placeholder="XXXX - XXXX - XXXX - XXXX"
              color="#9999BB"
            />
            <Button
              type="primary"
              className="redeem-giftcard"
            >
              <span>REDEEM GIFTCARD</span>
            </Button>
          </div>
        )}
      </div>
    </Modal>
  );
};

export { Cashier };
