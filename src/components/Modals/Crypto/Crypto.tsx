"use client";

import "@/components/Modals/Crypto/Crypto.scss";
import { useEffect, useState } from "react";
import { Modal } from "@/components/Modal";
import { useModalContext } from "@/contexts/ModalContext/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";
import { Button } from "@/components/Button";
import Image from "next/image";

const Crypto = () => {
  const { openedModals, toggleModal, data } = useModalContext();
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [conversionRate, setConversionRate] = useState<number>(0.0000164078);
  const [conversionAmount, setConversionAmount] = useState<number>(1);
  const [speed, setSpeed] = useState<string>("Normal");
  useEffect(() => {
    if (!openedModals.CRYPTO) return;

    const fetchData = async () => {
      setIsLoading(true);

      setTimeout(() => {
        setIsLoading(false);
      }, 1000); // Simulate loading
    };

    fetchData();
  }, [openedModals.CRYPTO]);

  const handleConversion = (e: any) => {
    console.log(e.target.value);
    setConversionAmount(e.target.value);
  };

  return (
    <Modal
      className="scoped-class-modal-enable-crypto"
      isOpen={openedModals.CRYPTO === true}
      onClose={() => toggleModal(EModalType.CRYPTO, "close")}
      showHeader={false}
    >
      <div className="crypto-modal-content">
        <div className="crypto-header">
          <div className="icon-wrapper">
            <Image
              src={`/assets/img/modal/cashier/crypto/${(data.CRYPTO?.provider).toLowerCase()}.svg`}
              alt="Provider Icon"
              width={32}
              height={36}
            />
            <span>{data.CRYPTO?.type} {data.CRYPTO?.provider}</span>
          </div>
          <div className="header-buttons">
            <Button
              className="close-mark"
              onClick={() => toggleModal(EModalType.CRYPTO, "close")}
            >
              <Image
                src="/assets/img/modal/cashier/crypto/close-mark.svg"
                alt=""
                width={14}
                height={14}
              />
            </Button>
          </div>
        </div>
        {data.CRYPTO?.type === "DEPOSIT" && (
          <div className="crypto-deposit">
            <div className="crypto-qr-wrapper">
              <Image
                src={`/assets/img/modal/cashier/crypto/qr_placeholder.png`}
                alt="QR Code"
                width={150}
                height={150}
              />
            </div>
            <div className="crypto-deposit-content">
              <div className="address-wrapper">
                <div className="crypto-input-wrapper">
                  <span>{isLoading ? "Loading..." : '3QE3etptCisaSrcoWcE8qfpBhZoffQ5p9R'}</span>
                </div>
                <Button
                  className="copy-deposit-address"
                  onClick={() => navigator.clipboard.writeText('3QE3etptCisaSrcoWcE8qfpBhZoffQ5p9R')}
                >
                  <span>COPY</span>
                </Button>
              </div>
              <span className="wallet-description">Only send ETH to the address above through Litecoin Network. 3 confirmation required</span>
              <div className="conversion-rate-wrapper">
                <div className="conversion-chips">
                  <Image
                    src={`/assets/img/app/chips.svg`}
                    alt="Chips"
                    width={16}
                    height={16}
                  />
                  <input
                    type="number"
                    color="#9999BB"
                    value={conversionAmount}
                    onChange={handleConversion}
                  />
                </div>
                <span>=</span>
                <div className="conversion-chips">
                  <Image
                    src={`/assets/img/modal/cashier/crypto/${(data.CRYPTO?.provider).toLowerCase()}.svg`}
                    alt="Chips"
                    width={16}
                    height={16}
                  />
                  <span>{conversionAmount * conversionRate}</span>
                </div>
              </div>
            </div>
          </div>
        )}
        {data.CRYPTO?.type === "WITHDRAW" && (
          <div className="crypto-withdraw">
            <div className="crypto-withdraw-content">
              <div className="address-wrapper">
                <div className="crypto-input-wrapper">
                  <input
                    type="text"
                    placeholder="Paste BTC address to withdraw..."
                  />
                </div>
                <Button
                  type="primary"
                  className="withdraw-button"
                >
                  <span>WITHDRAW</span>
                </Button>
              </div>
              <span className="wallet-description">The value subtracted from your balance may vary between now and the time we process your withdrawal</span>
              <span className="wallet-title">Withdrawal Amount</span>
              <div className="conversion-rate-wrapper">
                <div className="conversion-chips" style={
                  {
                    width: '35%',
                  }
                }>
                  <Image
                    src={`/assets/img/app/chips.svg`}
                    alt="Chips"
                    width={16}
                    height={16}
                  />
                  <input
                    type="number"
                    color="#9999BB"
                    value={conversionAmount}
                    onChange={handleConversion}
                  />
                </div>
                <span>=</span>
                <div className="conversion-chips">
                  <Image
                    src={`/assets/img/modal/cashier/crypto/${(data.CRYPTO?.provider).toLowerCase()}.svg`}
                    alt="Chips"
                    width={16}
                    height={16}
                  />
                  <span>{conversionAmount * conversionRate}</span>
                </div>
              </div>
              <div className="withdraw-speeds-wrapper">
                <div className="withdraw-speed" onClick={() => setSpeed("Slow")} {...(speed === "Slow" && { className: "withdraw-speed active" })}>
                  <span>Slow</span>
                </div>
                <div className="withdraw-speed" onClick={() => setSpeed("Normal")} {...(speed === "Normal" && { className: "withdraw-speed active" })}>
                  <span>Normal</span>
                </div>
                <div className="withdraw-speed" onClick={() => setSpeed("Fast")} {...(speed === "Fast" && { className: "withdraw-speed active" })}>
                  <span>Fast</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};

export { Crypto };
