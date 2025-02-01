"use client";

import { ChevronLeft } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import { Modal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import { EModalType } from "@/contexts/ModalContext";
import type { ICryptoAddress } from "@/contexts/WalletContext/types";
import { EWithdrawSpeed } from "@/contexts/WalletContext/types";
import { useWalletContext } from "@/contexts/WalletContext/WalletContext";
import { useModal } from "@/hooks/useModal";

const Crypto = () => {
  const { data, closeModal, isOpen } = useModal(EModalType.CRYPTO);
  const { makeCryptoWithdraw, getEstimatedFee, getCryptoAddressForMethod } =
    useWalletContext();

  const [rate, setRate] = useState<number>(1);
  const [coinAmount, setCoinAmount] = useState<number>(0);
  const [withdrawSpeed, setWithdrawSpeed] = useState<EWithdrawSpeed>(
    EWithdrawSpeed.NORMAL,
  );
  const [withdrawAddress, setWithdrawAddress] = useState<string>("");
  const [estimatedFee, setEstimatedFee] = useState<number>(0);
  const [cryptoAddress, setCryptoAddress] = useState<ICryptoAddress | null>(
    null,
  );

  useEffect(() => {
    const fetchCryptoAddress = async () => {
      if (!data?.method) return;
      const method = data?.method;
      const cryptoAddress = await getCryptoAddressForMethod(method);
      setRate(method.coinData?.coinPrice);
      setCryptoAddress(cryptoAddress);
    };

    fetchCryptoAddress();
  }, [data?.method, getCryptoAddressForMethod]);

  const onCoinAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCoinAmount(parseFloat(e.target.value));
  };

  useEffect(() => {
    const fetchEstimatedFee = async () => {
      if (!data?.method) return;
      const response = await getEstimatedFee(data?.method.key, withdrawSpeed);
      setEstimatedFee(response);
    };
    fetchEstimatedFee();
  }, [withdrawSpeed, data?.method, getEstimatedFee]);

  const handleWithdraw = async () => {
    const method = data?.method;
    if (!method) return;
    if (!withdrawAddress) return;
    if (!coinAmount) return;
    const response = await makeCryptoWithdraw(
      method,
      coinAmount / rate,
      withdrawAddress,
      withdrawSpeed,
    );
    if (response.success) {
      closeModal();
      if (coinAmount > 1640) {
        // toggleModal(EModalType.MANUAL_WITHDRAW, "open", {
        //   title: "Manual approval required",
        //   type: "REQUESTED",
        // });
      } else {
        toast.success("Withdrawal request sent successfully");
      }
    }
  };

  return (
    <Modal
      className="flex !max-w-2xl flex-col items-center justify-center rounded-xl border border-modal-b bg-gray-main shadow-neutral"
      isOpen={isOpen}
      onClose={closeModal}
      showHeader={false}
    >
      <div className="flex size-full flex-col gap-6 py-4">
        <div className="flex items-center gap-2 px-4">
          <div className="flex gap-2 rounded-lg p-1">
            <Button
              variant="secondary"
              size="md"
              className="!h-8 pl-[7px]"
              onClick={closeModal}
            >
              <ChevronLeft />
              Back
            </Button>
          </div>
          <div className="flex items-center gap-2">
            <Image
              src={
                `${data?.method?.icon}` ||
                "/assets/img/modal/cashier/wallet.png"
              }
              alt="Chips Icon"
              width={24}
              height={0}
            />
            <span className="font-medium capitalize">
              {data?.type.toLowerCase()} {data?.method?.name}
            </span>
          </div>
        </div>
        {data?.type === "DEPOSIT" && (
          <div className="flex h-36 w-full gap-4 px-4">
            <div className="flex min-h-36 min-w-36 items-center justify-center bg-transparent">
              <Image
                src={
                  cryptoAddress?.qrCode ||
                  "/assets/img/modal/cashier/crypto/qr-code.png"
                }
                alt="QR Code"
                className="rounded"
                width={144}
                height={144}
              />
            </div>
            <div className="flex size-full flex-col justify-between">
              <div className="flex flex-col gap-1">
                <span className="text-sm font-medium text-foreground">
                  Deposit Address
                </span>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    className="w-full rounded-md border border-modal-b bg-gray-main p-2 text-sm text-white shadow-counter"
                    value={cryptoAddress?.address}
                    readOnly
                  />
                  <Button
                    variant="gold"
                    size={"md"}
                    className="h-9"
                    onClick={() =>
                      navigator.clipboard.writeText(
                        cryptoAddress?.address || "",
                      )
                    }
                  >
                    Copy
                  </Button>
                </div>
                <span className="text-xs font-bold text-gold-main">
                  Our payment processor is having delay issues, some deposits
                  might take longer than usual.
                </span>
                <span className="text-xs font-medium text-foreground">
                  Only send {data?.method?.name} to this address.
                </span>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex w-1/2 items-center gap-4">
                  <div className="flex h-10 w-1/2 items-center gap-2 rounded-md border border-modal-b bg-gray-main p-2 shadow-counter">
                    <div className="text-xl">
                      <Icons.Coin />
                    </div>
                    <input
                      value={coinAmount}
                      onChange={onCoinAmountChange}
                      type="number"
                      className="w-full bg-transparent text-xs text-white"
                      placeholder="0.00"
                    />
                  </div>
                  <div className="text-white">=</div>
                  <div className="flex h-10 w-1/2 items-center gap-2 rounded-md border border-modal-b bg-gray-main p-2 shadow-counter">
                    <div className="min-w-1/3 text-xl">
                      <Image
                        src={
                          data?.method?.icon ||
                          "/assets/img/modal/cashier/wallet.png"
                        }
                        alt="Chips"
                        width={16}
                        height={16}
                      />
                    </div>
                    <span className="text-xs">
                      {isNaN(coinAmount / rate)
                        ? 0
                        : (coinAmount / rate).toFixed(5)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {data?.type === "WITHDRAW" && (
          <div className="flex w-full flex-col gap-5 px-4 text-sm">
            <div className="flex flex-col gap-2">
              <div className="text-sm font-medium text-foreground">
                Withdraw Address
              </div>
              <div className="flex w-full items-center gap-4">
                <input
                  type="text"
                  className="w-full rounded-md border border-modal-b bg-gray-main p-2 text-sm text-white/50 shadow-counter"
                  value={withdrawAddress}
                  placeholder={`Paste ${data?.method?.name} address to withdraw...`}
                  onChange={(e) => setWithdrawAddress(e.target.value)}
                />
                <Button
                  className="h-full p-2 px-4 font-normal"
                  onClick={handleWithdraw}
                >
                  Withdraw
                </Button>
              </div>
              <span className="text-xs font-bold text-gold-main">
                Our payment processor is having delay issues, some withdraws
                might take longer than usual.
              </span>
              <span className="w-4/5 text-xs font-medium text-foreground">
                The value subtracted from your balance may vary between now and
                the time we process your withdrawal
              </span>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex w-full items-center gap-1">
                <span className="text-sm font-medium text-foreground">
                  Withdrawal Amount
                </span>

                {estimatedFee > 0 && (
                  <div>
                    <span className="text-xs font-medium text-white/25">
                      (Est. Network Fee: ${estimatedFee || 0})
                    </span>
                  </div>
                )}
              </div>
              <div className="flex w-full items-center gap-4 lg:w-2/5">
                <div className="flex h-10 w-1/2 items-center gap-2 rounded-md border border-modal-b bg-gray-main p-2 shadow-counter">
                  <div className="text-xl">
                    <Icons.Coin />
                  </div>
                  <input
                    value={coinAmount}
                    onChange={onCoinAmountChange}
                    type="number"
                    className="w-full bg-transparent text-xs text-white"
                    placeholder="0.00"
                  />
                </div>
                <div className="text-white">=</div>
                <div className="flex h-10 w-1/2 items-center gap-2 rounded-md border border-modal-b bg-gray-main p-2 shadow-counter">
                  <div className="min-w-1/3 text-xl">
                    <Image
                      src={
                        data?.method?.icon ||
                        "/assets/img/modal/cashier/wallet.png"
                      }
                      alt="Chips"
                      width={16}
                      height={16}
                    />
                  </div>
                  <span className="text-xs">
                    {isNaN(coinAmount / rate)
                      ? 0
                      : (coinAmount / rate).toFixed(5)}
                  </span>
                </div>
              </div>
              <div className="flex w-full items-center gap-2 lg:w-2/5">
                <Button
                  variant="secondary"
                  className="w-full"
                  onClick={() => setWithdrawSpeed(EWithdrawSpeed.SLOW)}
                >
                  <span
                    className={`${
                      withdrawSpeed === EWithdrawSpeed.SLOW
                        ? "text-white"
                        : "text-white/50"
                    }`}
                  >
                    Slow
                  </span>
                </Button>
                <Button
                  variant="secondary"
                  className="w-full"
                  onClick={() => setWithdrawSpeed(EWithdrawSpeed.NORMAL)}
                >
                  <span
                    className={`${
                      withdrawSpeed === EWithdrawSpeed.NORMAL
                        ? "text-white"
                        : "text-white/50"
                    }`}
                  >
                    Normal
                  </span>
                </Button>
                <Button
                  variant="secondary"
                  className="w-full"
                  onClick={() => setWithdrawSpeed(EWithdrawSpeed.FAST)}
                >
                  <span
                    className={`${
                      withdrawSpeed === EWithdrawSpeed.FAST
                        ? "text-white"
                        : "text-white/50"
                    }`}
                  >
                    Fast
                  </span>
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};

export { Crypto };
