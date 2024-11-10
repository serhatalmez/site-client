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
import { SkinsbackGame } from "@/features/skinsback/types";
import { useSkinsbackContext } from "@/contexts/SkinsbackContext";

const Cashier = () => {
  const { openedModals, toggleModal, data } = useModalContext();
  const {
    methods,
    getCryptoAddressForMethod,
    makeSkinsbackDeposit,
    getRequiredWager,
  } = useWalletContext();
  const {
    setGame,
    setPage,
    setSearch,
    setMaxPrice,
    setMinPrice,
    setSort,
    removeAllFromCart,
  } = useSkinsbackContext();
  const router = useRouter();
  const [wagered, setWagered] = useState<number>(0);
  const [wagerToWithdraw, setWagerToWithdraw] = useState<number>(1);
  const [wagerLock, setWagerLock] = useState<boolean>(false);
  const [wagerProgress, setWagerProgress] = useState<number>(0);

  useEffect(() => {
    if (data.CASHIER?.type === "WITHDRAW") {
      const fetchData = async () => {
        const response = await getRequiredWager();
        setWagered(response.wagered);
        setWagerToWithdraw(response.wagerToWithdraw);
        setWagerLock(response.wagered < response.wagerToWithdraw);
      };

      fetchData();
    }
  }, [data, wagered, wagerToWithdraw, wagerLock, getRequiredWager]);

  useEffect(() => {
    if (wagered > 0 && wagerToWithdraw > 0) {
      setWagerProgress((wagered / wagerToWithdraw) * 100);
    }
  }, [wagered, wagerToWithdraw]);

  const handleCryptoProvider = async (method: IWalletMethods) => {
    const cryptoAddress = await getCryptoAddressForMethod(method);

    if (data.CASHIER?.type === "DEPOSIT") {
      toggleModal(EModalType.CRYPTO, "open", {
        type: data.CASHIER?.type,
        method,
        cryptoAddress,
      });
      return;
    } else if (data.CASHIER?.type === "WITHDRAW") {
      toggleModal(EModalType.CRYPTO, "open", {
        type: data.CASHIER?.type,
        method,
        cryptoAddress,
      });
      return;
    }
  };

  const handleSkinsProvider = async (method: IWalletMethods) => {
    toggleModal(EModalType.CASHIER, "close");
    if (data.CASHIER?.type === "DEPOSIT") {
      const data = await makeSkinsbackDeposit(
        method.key.toLowerCase() as SkinsbackGame
      );
      window.open(data.data.url, "_blank");
    } else {
      setGame(method.key.toLowerCase() as SkinsbackGame);
      setPage(1);
      setSearch(null);
      setMinPrice(null);
      setMaxPrice(null);
      setSort("desc");
      removeAllFromCart();
      router.push(`/withdraw/skins`);
    }
  };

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
              onClick={() =>
                toggleModal(EModalType.CASHIER, "open", { type: "DEPOSIT" })
              }
            >
              <span
                className={(data.CASHIER?.type === "DEPOSIT" && "active") || ""}
              >
                DEPOSIT
              </span>
            </Button>
            <Button
              className="cashier-button"
              onClick={() =>
                toggleModal(EModalType.CASHIER, "open", { type: "WITHDRAW" })
              }
            >
              <span
                className={
                  (data.CASHIER?.type === "WITHDRAW" && "active") || ""
                }
              >
                WITHDRAW
              </span>
            </Button>
          </div>
        </div>
        {(!wagerLock || data.CASHIER?.type === "DEPOSIT") && (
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
                        disabled={method.disabledCashierMethods.includes(
                          data.CASHIER?.type
                        )}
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
                        disabled={method.disabledCashierMethods.includes(
                          data.CASHIER?.type
                        )}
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
                        disabled={method.disabledCashierMethods.includes(
                          data.CASHIER?.type
                        )}
                        onClick={() => handleCryptoProvider(method)}
                      />
                    );
                  }
                })}
              </div>
            </div>
          </div>
        )}
        {/* {data.CASHIER?.type === "DEPOSIT" && (
          <div className="cashier-input-wrapper">
            <input
              type="text"
              placeholder="XXXX - XXXX - XXXX - XXXX"
              color="#9999BB"
            />
            <Button type="primary" className="redeem-giftcard">
              <span>REDEEM GIFTCARD</span>
            </Button>
          </div>
        )} */}
        {data.CASHIER?.type === "WITHDRAW" && wagerLock && (
          <>
            <div className="wager-required-container">
              <div className="wager-required-title">Wager Required</div>
              <div className="wager-required-content">
                <span>
                  We require you to wager this amount one time before
                  withdrawing to prevent abuse. For example if you deposit 50
                  gems you must play through with 50 gems before withdraws are
                  available. For any questions please contact support.
                </span>

                <div className="required-container">
                  <div className="required-progress">
                    <div className="wagered">
                      <Image
                        src="/assets/img/app/chips.svg"
                        alt="Chips Icon"
                        width={16}
                        height={16}
                      />
                      <span>{wagered.toFixed(2)}</span>
                    </div>
                    <span>/</span>
                    <div className="wagerToWithdraw">
                      <Image
                        src="/assets/img/app/chips.svg"
                        alt="Chips Icon"
                        width={16}
                        height={16}
                      />
                      <span>{wagerToWithdraw.toFixed(2)}</span>
                    </div>
                  </div>
                  <div className="required-progress-bar">
                    <div
                      className="required-progress-bar-inner"
                      style={{ width: `${wagerProgress}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </Modal>
  );
};

export { Cashier };
