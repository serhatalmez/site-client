"use client";

import { useMutation } from "@tanstack/react-query";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type {
  ICryptoAddress,
  IWalletMethods,
} from "@/contexts/WalletContext/types";
import { EWithdrawSpeed } from "@/contexts/WalletContext/types";
import {
  getCryptoAddressForMethod,
  getEstimatedFee as getEstimatedFeeDomain,
  makeCryptoWithdraw as makeCryptoWithdrawDomain,
} from "@/features/wallet/domain";
import Coin from "@/icons/coin.svg";
import Copy from "@/icons/copy.svg";
import Warning from "@/icons/warning.svg";
import { cn } from "@/lib/utils";
import { commafy } from "@/utils/commafy";

import { Tabs } from "../tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import type { CryptoMethod } from "./cashier";

interface SelectedCryptoMethod {
  name: string;
  network: string;
  method: IWalletMethods;
}

interface CashierProviderCryptoProps {
  type: "DEPOSIT" | "WITHDRAW";
  method: CryptoMethod;
}

// Constants
const networkColors = {
  ERC20: "text-[#627EEA] bg-[#272E4A]",
  TRC20: "text-[#C70000] bg-[#C7000025]",
  LTC: "text-[#949494] bg-[#94949450]",
  BTC: "text-[#f69c3d] bg-[#f69c3d25]",
};

const CashierProviderCrypto: React.FC<CashierProviderCryptoProps> = ({
  type,
  method,
}) => {
  const [selectedMethod, setSelectedMethod] =
    useState<SelectedCryptoMethod | null>(null);

  const makeCryptoWithdraw = useMutation({
    mutationFn: makeCryptoWithdrawDomain,
    mutationKey: ["MAKE_CRYPTO_WITHDRAW"],
  });

  const [rate, setRate] = useState<number>(1);
  const [coinAmount, setCoinAmount] = useState<number>(0);
  const [withdrawSpeed, setWithdrawSpeed] = useState<EWithdrawSpeed>(
    EWithdrawSpeed.MEDIUM,
  );
  const [withdrawAddress, setWithdrawAddress] = useState<string>("");
  const [estimatedFee, setEstimatedFee] = useState<
    Record<EWithdrawSpeed, number>
  >({
    HIGH: 0,
    MEDIUM: 0,
    LOW: 0,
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
    const foundMethod = (method as CryptoMethod).data.find(
      (foundMethod) => foundMethod.network === network,
    );

    if (foundMethod) {
      setSelectedMethod((prev) => ({ name: "", ...prev, ...foundMethod }));
    }
  };
  const handleWithdraw = (selectedMethod: SelectedCryptoMethod) => {
    if (!selectedMethod) return;
    makeCryptoWithdraw.mutate(
      {
        method: selectedMethod.method,
        amount: coinAmount,
        address: withdrawAddress,
        feeLevel: withdrawSpeed,
      },
      {
        onSuccess: () => {
          toast.success("Withdrawal request sent successfully");
        },
      },
    );
  };

  useEffect(() => {
    if (!method) return;
    const filteredMethods = (
      (method?.data as CryptoMethod["data"]) ?? []
    ).filter(
      (method) =>
        !method.method.disabledCashierMethods.includes(type ?? "DEPOSIT"),
    );

    setSelectedMethod({
      name: method?.name,
      network: filteredMethods[0].network,
      method: filteredMethods[0].method,
    });
  }, [method, type]);

  if (!selectedMethod) {
    return;
  }

  const convertFee = (fee: number) => {
    return commafy(fee * rate);
  };

  const filteredMethods = ((method?.data as CryptoMethod["data"]) ?? []).filter(
    (method) =>
      !method.method.disabledCashierMethods.includes(type ?? "DEPOSIT"),
  );

  const handleSpeedChange = (index: number) => {
    switch (index) {
      case 0:
        setWithdrawSpeed(EWithdrawSpeed.LOW);
        break;
      case 1:
        setWithdrawSpeed(EWithdrawSpeed.MEDIUM);
        break;
      case 2:
        setWithdrawSpeed(EWithdrawSpeed.HIGH);
        break;
      default:
        break;
    }
  };

  return (
    <div
      className={cn(
        "flex flex-col size-full gap-6 transition-all duration-300 ease-in-out animate-in",
        type === "DEPOSIT" && "max-w-60",
      )}
    >
      {type === "DEPOSIT" && (
        <div className="flex size-full flex-col items-center gap-4">
          <div className="flex w-max items-center justify-center rounded-3xl border border-dark-1 bg-dark-4 p-6">
            <Image
              src={
                cryptoAddress?.qrCode ||
                "/assets/img/modal/cashier/crypto/qr-code.png"
              }
              alt="QR Code"
              className="rounded-lg"
              width={192}
              height={192}
            />
          </div>
          <div className="flex size-full flex-col justify-between pb-1">
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between text-sm font-semibold text-light-2">
                <span className="font-semibold">Address</span>

                <Select
                  value={selectedMethod.network}
                  onValueChange={changeSelectedMethod}
                >
                  <SelectTrigger
                    className={cn(
                      "flex items-center gap-2 rounded-full h-7 w-max px-3 py-1  text-xs  ",
                      networkColors[
                        selectedMethod.network as keyof typeof networkColors
                      ],
                    )}
                    size="sm"
                  >
                    <SelectValue className="">
                      <div className="flex items-center gap-2">
                        <Image
                          src={`/assets/v2/cashier/networks/${selectedMethod.network.toLowerCase()}.png`}
                          alt={`${selectedMethod.network} Icon`}
                          className="rounded-full"
                          width={18}
                          height={18}
                        />
                        <span className="font-semibold capitalize">
                          {selectedMethod.network}
                        </span>
                        {/* <ChevronDown className="size-4" /> */}
                      </div>
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {filteredMethods.map((method) => (
                      <SelectItem
                        key={method.network}
                        value={method.network}
                        className={cn(
                          "flex w-full ",
                          networkColors[
                            method.network as keyof typeof networkColors
                          ],
                        )}
                      >
                        <div className="flex items-center gap-2">
                          <Image
                            src={`/assets/v2/cashier/networks/${method.network.toLowerCase()}.png`}
                            alt={`${method.network} Icon`}
                            className="rounded-full"
                            width={20}
                            height={20}
                          />
                          <span className="text-xs font-medium capitalize">
                            {method.network}
                          </span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center gap-2 rounded bg-dark-4">
                <Input
                  value={cryptoAddress?.address}
                  readOnly
                  className="!h-full w-full truncate font-semibold"
                />
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() =>
                    navigator.clipboard.writeText(cryptoAddress?.address || "")
                  }
                >
                  <Copy />
                </Button>
              </div>
            </div>
            {/* <div className="flex flex-col items-start justify-center w-full gap-1">
              <span className="text-sm font-medium text-white">
                Exchange Rate
              </span>
              <div className="flex items-center w-1/2 gap-4">
                <Input
                  value={coinAmount}
                  onChange={onCoinAmountChange}
                  type="number"
                  className="w-full"
                  variant="secondary"
                />
                =
                <Input
                  value={
                    isNaN(coinAmount / rate)
                      ? 0
                      : (coinAmount / rate).toFixed(5)
                  }
                  readOnly
                  className="w-full"
                  variant="secondary"
                />
              </div>
            </div> */}
          </div>

          <WarningBanner type={type} selectedMethod={selectedMethod} />
        </div>
      )}

      {type === "WITHDRAW" && (
        <div className="flex w-full flex-col gap-6 text-sm ">
          <div className="flex w-full flex-col gap-2">
            <div className="flex w-full items-center gap-1">
              <span className="text-sm font-medium text-foreground">
                Amount
              </span>

              {/* {estimatedFee[withdrawSpeed] > 0 && (
                <div>
                  <span className="text-xs font-medium text-white/25">
                    (Est. Network Fee: {estimatedFee[withdrawSpeed] ?? 0})
                  </span>
                </div>
              )} */}
            </div>

            <div className="flex w-full items-center gap-4">
              <div className="flex h-12 w-full items-center gap-2 rounded-md border border-modal-b bg-dark-4 p-2 ">
                <div className="text-xl">
                  <Coin />
                </div>
                <Input
                  value={coinAmount}
                  onChange={onCoinAmountChange}
                  type="number"
                  className="w-full border-none bg-transparent pl-0 text-xs font-semibold text-white"
                  placeholder="0.00"
                />
              </div>
              <div className="text-sm text-light-3">=</div>
              <div className="flex h-12 w-full items-center gap-2 rounded-md border border-modal-b bg-dark-4 p-2 ">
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
                <span className="text-xs font-semibold">
                  {isNaN(coinAmount / rate)
                    ? 0
                    : (coinAmount / rate).toFixed(5)}
                </span>
              </div>
            </div>
          </div>

          {/* Withdraw Address */}
          <div className="flex flex-col gap-1">
            <div className="text-sm font-semibold text-light-2">Address</div>
            <div className="flex w-full items-center gap-4">
              <Input
                value={withdrawAddress}
                onChange={(e) => setWithdrawAddress(e.target.value)}
                placeholder={`Paste ${method?.name} address to withdraw...`}
                className="h-12 w-full"
              />
            </div>

            {/* <span className="w-full mt-1 text-sm font-medium text-foreground">
              The value subtracted from your balance may vary between now and
              the time we process your withdrawal
            </span> */}
          </div>

          <WarningBanner type={type} selectedMethod={selectedMethod} />

          {/* Withdraw Speed Tabs*/}
          <div className="flex w-full items-center justify-between gap-2 max-md:flex-wrap">
            <div className="flex w-full max-w-md items-center">
              <Tabs
                tabs={[
                  {
                    name: (
                      <div className="flex size-full items-center gap-3 text-light-2">
                        Slow
                        <span className="flex items-center gap-1 text-sm text-white">
                          <Coin className="size-4" />
                          {convertFee(estimatedFee.LOW)}
                        </span>
                      </div>
                    ),
                  },
                  {
                    name: (
                      <div className="flex size-full items-center gap-3 text-light-2">
                        Normal
                        <span className="flex items-center gap-1 text-sm text-white">
                          <Coin className="size-4" />
                          {convertFee(estimatedFee.MEDIUM)}
                        </span>
                      </div>
                    ),
                  },
                  {
                    name: (
                      <div className="flex size-full justify-between gap-3 text-light-2">
                        Fast
                        <span className="flex items-center gap-1 text-sm text-white">
                          <Coin className="size-4" />
                          {convertFee(estimatedFee.HIGH)}
                        </span>
                      </div>
                    ),
                  },
                ]}
                buttonVariant="secondary"
                containerClassName="w-full rounded"
                buttonClassName="h-8 border-none "
                tabsClassName="w-full bg-dark-4 max-md:flex-col"
                showContent={false}
                currentIndex={
                  withdrawSpeed === EWithdrawSpeed.LOW
                    ? 0
                    : withdrawSpeed === EWithdrawSpeed.MEDIUM
                      ? 1
                      : 2
                }
                onTabChange={(index) => {
                  handleSpeedChange(index);
                }}
              />
            </div>
            <Button
              className="h-10 p-2 px-4 font-semibold"
              onClick={() => handleWithdraw(selectedMethod)}
            >
              Request Withdraw
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

// Warning Banner
const WarningBanner: React.FC<{
  type: "DEPOSIT" | "WITHDRAW";
  selectedMethod: SelectedCryptoMethod;
}> = ({ type, selectedMethod }) => {
  return (
    <div
      className="flex w-full flex-col gap-4 overflow-hidden rounded-lg border-light-4 bg-dark-1 p-4"
      style={{
        backgroundImage: `
          repeating-linear-gradient(90deg, #313643, #313643 6px, transparent 6px, transparent 12px),
          repeating-linear-gradient(180deg, #313643, #313643 6px, transparent 6px, transparent 12px),
          repeating-linear-gradient(90deg, #313643, #313643 6px, transparent 6px, transparent 12px),
          repeating-linear-gradient(180deg, #313643, #313643 6px, transparent 6px, transparent 12px)
        `,
        backgroundPosition: "left top, right top, left bottom, left top",
        backgroundRepeat: "repeat-x, repeat-y, repeat-x, repeat-y",
        backgroundSize: "100% 1px, 1px 100%, 100% 1px, 1px 100%",
      }}
    >
      <div className="flex items-center gap-1.5">
        <Warning className="size-4 text-yellow-3" />
        <span className="text-sm font-bold">Warning</span>
        {/* <div className="font-semibold text-white">
            {type === "DEPOSIT"
              ? `Only send ${selectedMethod.name} to this address.`
              : `Make sure your wallet supports the ${selectedMethod.network} network.`}
          </div> */}
      </div>

      <div className="text-sm font-medium text-light-2">
        {type === "DEPOSIT"
          ? `Only transfer ${selectedMethod.name} to this wallet using the ${selectedMethod.network} network. Sending anything else, will result in a permanent loss.`
          : `Your wallet must support the ${selectedMethod.network} network. Sending anything else, will result in a permanent loss.`}
      </div>
    </div>
  );
};
export { CashierProviderCrypto };
