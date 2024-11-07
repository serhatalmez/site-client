"use client";

import "@/components/Modals/Crypto/Crypto.scss";
import { useEffect, useState } from "react";
import { Modal } from "@/components/Modal";
import { useModalContext } from "@/contexts/ModalContext/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";
import { Button } from "@/components/Button";
import Image from "next/image";
import { useWalletContext } from "@/contexts/WalletContext/WalletContext";
import toast from "react-hot-toast";
const Crypto = () => {
  const { openedModals, toggleModal, data } = useModalContext();
  const { makeCryptoWithdraw } = useWalletContext();

  const rate = data.CRYPTO?.method?.coinData?.coinPrice || 1;

  const [coinAmount, setCoinAmount] = useState<number>(0);

  const [withdrawAddress, setWithdrawAddress] = useState<string>("");

  const onCoinAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCoinAmount(parseFloat(e.target.value));
  };

  const handleWithdraw = async () => {
    const method = data.CRYPTO?.method;
    if (!method) return;
    if (!withdrawAddress) return;
    if (!coinAmount) return;
    const response = await makeCryptoWithdraw(
      method,
      coinAmount / rate,
      withdrawAddress
    );
    if (response.success) {
      toggleModal(EModalType.CRYPTO, "close");
      if (coinAmount > 1640) {
        toggleModal(EModalType.MANUAL_WITHDRAW, "open", {
          title: "Manual approval required",
          type: "REQUESTED",
        });
      } else {
        toast.success("Withdrawal request sent successfully");
      }
    }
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
              src={
                data.CRYPTO?.method?.icon ||
                "/assets/img/modal/cashier/wallet.png"
              }
              alt="Provider Icon"
              width={32}
              height={36}
            />
            <span>
              {data.CRYPTO?.type} {data.CRYPTO?.method?.name}{" "}
              {data.CRYPTO.method?.isOmniBus ? "(ERC-20)" : ""}
            </span>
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
                src={
                  data.CRYPTO?.cryptoAddress?.qrCode ||
                  "/assets/img/modal/cashier/crypto/qr-code.png"
                }
                alt="QR Code"
                width={150}
                height={150}
              />
            </div>
            <div className="crypto-deposit-content">
              <div className="address-wrapper">
                <div className="crypto-input-wrapper">
                  <span className="crypto-address-text">
                    {data.CRYPTO?.cryptoAddress?.address}
                  </span>
                </div>
                <Button
                  className="copy-deposit-address"
                  onClick={() =>
                    navigator.clipboard.writeText(
                      data.CRYPTO?.cryptoAddress?.address || ""
                    )
                  }
                >
                  <span>COPY</span>
                </Button>
              </div>
              <span className="wallet-description">
                Only send {data.CRYPTO?.method?.name} to the address above{" "}
                {data.CRYPTO.method?.isOmniBus
                  ? "using the ERC-20 network"
                  : ""}
                .
              </span>
              <span className="wallet-description">
                The exchange rate shown below is an estimate. The final rate is
                determined by the time of the transaction.
              </span>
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
                    value={coinAmount}
                    onChange={onCoinAmountChange}
                  />
                </div>
                <span>=</span>
                <div className="conversion-chips">
                  <Image
                    src={
                      data.CRYPTO?.method?.icon ||
                      "/assets/img/modal/cashier/wallet.png"
                    }
                    alt="Chips"
                    width={16}
                    height={16}
                  />
                  <span>
                    {isNaN(coinAmount / rate) ? 0 : coinAmount / rate}
                  </span>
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
                    placeholder={`Paste ${data.CRYPTO?.method?.name} address to withdraw...`}
                    value={withdrawAddress}
                    onChange={(e) => setWithdrawAddress(e.target.value)}
                  />
                </div>
                <Button
                  type="primary"
                  className="withdraw-button"
                  onClick={handleWithdraw}
                >
                  <span>WITHDRAW</span>
                </Button>
              </div>
              <span className="wallet-description">
                {data.CRYPTO?.method?.name} will be sent to the address above{" "}
                {data.CRYPTO.method?.isOmniBus
                  ? "using the ERC-20 network"
                  : ""}
                .
              </span>
              <span className="wallet-description">
                The value subtracted from your balance may vary between now and
                the time we process your withdrawal
              </span>
              <span className="wallet-title">Withdrawal Amount</span>
              <div className="conversion-rate-wrapper">
                <div
                  className="conversion-chips"
                  style={{
                    width: "35%",
                  }}
                >
                  <Image
                    src={`/assets/img/app/chips.svg`}
                    alt="Chips"
                    width={16}
                    height={16}
                  />
                  <input
                    type="number"
                    color="#9999BB"
                    value={coinAmount}
                    onChange={onCoinAmountChange}
                    max={data.CRYPTO?.method?.maxAmount?.onWithdraw}
                    min={data.CRYPTO?.method?.minAmount?.onWithdraw}
                  />
                </div>
                <span>=</span>
                <div className="conversion-chips">
                  <Image
                    src={
                      data.CRYPTO?.method?.icon ||
                      "/assets/img/modal/cashier/wallet.png"
                    }
                    alt="Chips"
                    width={16}
                    height={16}
                  />
                  <span>{coinAmount / rate}</span>
                </div>
              </div>
              {/* {data.CRYPTO?.method?.coinData?.networkFee && (
                <div className="withdraw-speeds-wrapper">
                  <span>
                    Est. Network Fee: $
                    {data.CRYPTO?.method?.coinData?.networkFee || 0}
                  </span>
                </div>
              )} */}
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};

export { Crypto };
