"use client";

import { useMutation } from "@tanstack/react-query";
import { ChevronLeft } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

import { Modal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import type {
  ICryptoAddress,
  IWalletMethods,
} from "@/contexts/WalletContext/types";
import { EWithdrawSpeed } from "@/contexts/WalletContext/types";
import { EModalType } from "@/features/modal/types";
import {
  getCryptoAddressForMethod,
  getEstimatedFee as getEstimatedFeeDomain,
  makeCryptoWithdraw as makeCryptoWithdrawDomain,
} from "@/features/wallet/domain";
import { useModal } from "@/hooks/useModal";

import type { CryptoMethod } from "./cashier";

const Crypto = () => {
  const { data, closeModal, isOpen } = useModal(EModalType.CRYPTO);
  const [selectedMethod, setSelectedMethod] = useState<{
    name: string;
    network: string;
    method: IWalletMethods;
  } | null>(null);
  // const { getCryptoAddressForMethod } = useWalletContext();

  const makeCryptoWithdraw = useMutation({
    mutationFn: makeCryptoWithdrawDomain,
    mutationKey: ["MAKE_CRYPTO_WITHDRAW"],
  });

  const [rate, setRate] = useState<number>(1);
  const [coinAmount, setCoinAmount] = useState<number>(0);
  const [withdrawSpeed, setWithdrawSpeed] = useState<EWithdrawSpeed>(
    EWithdrawSpeed.NORMAL,
  );
  const [withdrawAddress, setWithdrawAddress] = useState<string>("");
  const [estimatedFee, setEstimatedFee] = useState<
    Record<EWithdrawSpeed, number>
  >({
    FAST: 0,
    NORMAL: 0,
    SLOW: 0,
  });
  const [cryptoAddress, setCryptoAddress] = useState<ICryptoAddress | null>(
    null,
  );

  const fetchCryptoAddress = useMutation({
    mutationFn: getCryptoAddressForMethod,
    mutationKey: ["GET_CRYPTO_ADDRESS"],
    onSuccess: (data) => {
      setCryptoAddress(data.data);
      if (selectedMethod && selectedMethod.method.coinData) {
        setRate(selectedMethod.method.coinData.coinPrice);
      }
    },
  });

  useEffect(() => {
    if (!selectedMethod) return;
    fetchCryptoAddress.mutate(selectedMethod.method);
  }, [selectedMethod]);

  const onCoinAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCoinAmount(parseFloat(e.target.value));
  };

  const getEstimatedFee = useMutation({
    mutationFn: getEstimatedFeeDomain,
    mutationKey: ["GET_ESTIMATED_FEE"],
    onSuccess: (data) => {
      setEstimatedFee(data.data);
    },
  });

  useEffect(() => {
    if (!selectedMethod) return;
    getEstimatedFee.mutate({ key: selectedMethod.method.key });
  }, [selectedMethod]);

  const changeSelectedMethod = (network: string) => {
    const method = (data?.method as CryptoMethod).data.find(
      (method) => method.network === network,
    );

    if (method) {
      setSelectedMethod((prev) => ({ name: "", ...prev, ...method }));
    }
  };
  const handleWithdraw = () => {
    if (!selectedMethod) return;
    makeCryptoWithdraw.mutate({
      method: selectedMethod.method,
      amount: coinAmount,
      address: withdrawAddress,
      feeLevel: withdrawSpeed,
    });
  };

  // const handleWithdraw = async () => {
  //   if (!selectedMethod) return;
  //   if (!withdrawAddress) return;
  //   if (!coinAmount) return;
  //   const response = await makeCryptoWithdraw(
  //     selectedMethod.method,
  //     coinAmount / rate,
  //     withdrawAddress,
  //     withdrawSpeed,
  //   );
  //   if (response.success) {
  //     closeModal();
  //     toast.success("Withdrawal request sent successfully");
  //   }
  // };

  useEffect(() => {
    if (data) {
      const filteredMethods = (
        (data?.method?.data as CryptoMethod["data"]) ?? []
      ).filter(
        (method) =>
          !method.method.disabledCashierMethods.includes(
            data?.type ?? "DEPOSIT",
          ),
      );

      setSelectedMethod({
        name: data?.method?.name,
        network: filteredMethods[0].network,
        method: filteredMethods[0].method,
      });
    }
  }, [data]);

  if (!selectedMethod) {
    return;
  }

  const filteredMethods = (
    (data?.method?.data as CryptoMethod["data"]) ?? []
  ).filter(
    (method) =>
      !method.method.disabledCashierMethods.includes(data?.type ?? "DEPOSIT"),
  );

  return (
    <Modal
      className="flex !max-w-2xl flex-col items-center justify-center rounded-xl border border-modal-b bg-gray-main shadow-neutral"
      isOpen={isOpen}
      onClose={closeModal}
      showHeader={false}
    >
      <div className="flex size-full flex-col gap-6">
        <div className="flex items-center gap-2">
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
                `${selectedMethod?.method?.icon}` ||
                "/assets/img/modal/cashier/wallet.png"
              }
              alt="Chips Icon"
              width={24}
              height={0}
            />
            <span className="font-medium capitalize">
              {data?.type.toLowerCase()} {selectedMethod?.name}
            </span>
          </div>
        </div>

        {filteredMethods.length > 1 && (
          <div className="mx-4 flex w-fit rounded-full bg-dark-secondary p-1">
            {filteredMethods.map((method) => (
              <div
                key={method.network}
                className={`flex cursor-pointer items-center gap-2 rounded-full px-6 py-1 transition-all ${
                  selectedMethod?.network === method.network
                    ? "bg-gray-secondary text-white"
                    : "text-white/50"
                }`}
                onClick={() => changeSelectedMethod(method.network)}
              >
                <Image
                  src={`/assets/v2/cashier/networks/${method.network.toLowerCase()}.png`}
                  alt={`${method.network} Icon`}
                  className="rounded-full"
                  width={20}
                  height={20}
                />
                <span className="font-medium capitalize">{method.network}</span>
              </div>
            ))}
          </div>
        )}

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
                          selectedMethod?.method?.icon ||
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

                {estimatedFee[withdrawSpeed] > 0 && (
                  <div>
                    <span className="text-xs font-medium text-white/25">
                      (Est. Network Fee: {estimatedFee[withdrawSpeed] ?? 0})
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
                        selectedMethod?.method.icon ||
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

        <div className="flex w-full flex-col bg-gray-main px-4">
          <div className="flex items-center gap-[2px]">
            <Icons.Warning />

            <div className="text-white">
              {data?.type === "DEPOSIT"
                ? `Only send ${selectedMethod.name} to this address.`
                : `Make sure your wallet supports the ${selectedMethod.network} network.`}
            </div>
          </div>

          <div className="text-white/50">
            {data?.type === "DEPOSIT"
              ? `Only transfer ${selectedMethod.name} to this wallet using the ${selectedMethod.network} network. Sending anything else, will result in a permanent loss.`
              : `Your wallet must support the ${selectedMethod.network} network. Sending anything else, will result in a permanent loss.`}
          </div>
        </div>
      </div>
    </Modal>
  );
};

export { Crypto };
