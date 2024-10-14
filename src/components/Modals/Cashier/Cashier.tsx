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

const Cashier = () => {
  const { openedModals, toggleModal, data } = useModalContext();
  const router = useRouter();
  const [otp, setOtp] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [depositUrl, setDepositUrl] = useState<string | null>(null);
  useEffect(() => {
    if (!openedModals.CASHIER) return;

    const fetchData = async () => {
      setIsLoading(true);
      const { success, data } = await makeSkinsbackDeposit();
      if (!success) {
        // Handle error
        return;
      }

      setDepositUrl(data.url);
      setIsLoading(false);
    };

    fetchData();
  }, [openedModals.CASHIER]);

  const handleCryptoProvider = (provider: string) => {
    toggleModal(EModalType.CRYPTO, "open", { type: data.CASHIER?.type, provider });
  };

  const handleSkinsProvider = (provider: string) => {
    toggleModal(EModalType.CASHIER, "close");
    if (data.CASHIER?.type === "DEPOSIT") {
      // redirecting to skinsback deposit page
      if (!depositUrl) return;
      window.open(depositUrl, "_blank");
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
              <ProviderCard
                logo="/assets/img/modal/cashier/provider-csgo.svg"
                name="CS2"
                description="Skinsback"
                multiplier={1}
                color="#D38135"
                disabled={false}
                onClick={() => handleSkinsProvider("CS2")}
              />
              <ProviderCard
                logo="/assets/img/modal/cashier/provider-dota.svg"
                name="DOTA"
                description="Skinsback"
                multiplier={1}
                color="#BD3737"
                disabled={true}
              />
              <ProviderCard
                logo="/assets/img/modal/cashier/provider-rust.svg"
                name="RUST"
                description="Skinsback"
                multiplier={1}
                color="#773227"
                disabled={true}
              />
            </div>
          </div>
          <div className="cashier-provider">
            <span>FIAT CURRENCY</span>
            <div className="provider-items">
              <ProviderCard
                logo="/assets/img/modal/cashier/provider-credit-card.svg"
                name="Credit Card"
                description=""
                multiplier={1}
                color="#D38135"
                disabled={true}
              />
            </div>
          </div>
          <div className="cashier-provider">
            <span>CRYPTOCURRENCIES</span>
            <div className="provider-items">
              <ProviderCard
                logo="/assets/img/modal/cashier/provider-bitcoin.svg"
                name="BITCOIN"
                description=""
                multiplier={1}
                color="#F7931A"
                disabled={false}
                onClick={() => handleCryptoProvider("BITCOIN")}
              />
              <ProviderCard
                logo="/assets/img/modal/cashier/provider-ethereum.svg"
                name="ETHEREUM"
                description=""
                multiplier={1}
                color="#FFFFFF"
                disabled={false}
                onClick={() => handleCryptoProvider("ETHEREUM")}
              />
              <ProviderCard
                logo="/assets/img/modal/cashier/provider-litecoin.svg"
                name="LITECOIN"
                description=""
                multiplier={1}
                color="#9DDEFF"
                disabled={false}
                onClick={() => handleCryptoProvider("LITECOIN")}
              />
              <ProviderCard
                logo="/assets/img/modal/cashier/provider-usdc.svg"
                name="USDC"
                description=""
                multiplier={1}
                color="#2775CA"
                disabled={false}
                onClick={() => handleCryptoProvider("USDC")}
              />
              <ProviderCard
                logo="/assets/img/modal/cashier/provider-usdt.svg"
                name="USDT"
                description=""
                multiplier={1}
                color="#50AF95"
                disabled={false}
                onClick={() => handleCryptoProvider("USDT")}
              />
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
