import { useMutation } from "@tanstack/react-query";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";

import { makeNicheclearDeposit } from "@/features/wallet/domain";
import Check from "@/icons/check.svg";
import Coin from "@/icons/coin.svg";
import Info from "@/icons/info_filled.svg";
import { cn } from "@/lib/utils";

import { Button } from "../../ui/button";
import { Input } from "../../ui/input";

interface ICreditCardProps {
  toggled: boolean;
  onBack: () => void;
  region?: string;
  method?: string;
  closeModal: () => void;
}

const CashierCardInfo = ({
  toggled,
  onBack,
  region,
  method,
  closeModal,
}: ICreditCardProps) => {
  const [firstName, setFirstName] = useState<string>("");
  const [lastName, setLastName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [cpfNumber, setCpfNumber] = useState<string>("");
  const [message, setMessage] = useState<{
    type: "error" | "success";
    message: string;
  } | null>(null);

  const isPix = useMemo(() => {
    return method === "PIX";
  }, [method]);

  const [coinAmount, setCoinAmount] = useState<number | "">(20);
  const [fiatAmount, setFiatAmount] = useState<number | "">(20 / 1.64);
  const [lastChanged, setLastChanged] = useState<"coin" | "fiat">("coin");
  const rate = 1.64;
  useEffect(() => {
    if (lastChanged === "coin" && coinAmount !== "") {
      setFiatAmount(parseFloat((coinAmount / rate).toFixed(2)));
    }
  }, [coinAmount]);

  useEffect(() => {
    if (lastChanged === "fiat" && fiatAmount !== "") {
      setCoinAmount(parseFloat((fiatAmount * rate).toFixed(2)));
    }
  }, [fiatAmount]);
  const onCoinAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLastChanged("coin");
    const value = e.target.value;
    setCoinAmount(value === "" ? "" : parseFloat(value));
  };

  const onFiatAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLastChanged("fiat");
    const value = e.target.value;
    setFiatAmount(value === "" ? "" : parseFloat(value));
  };

  const handleNicheclearDeposit = useMutation({
    mutationFn: makeNicheclearDeposit,
    mutationKey: ["MAKE_NICHECLEAR_DEPOSIT"],
    onSuccess: (data) => {
      if (!data.data) return;
      window.open(data.data, "_blank");
      setMessage({
        type: "success",
        message: "Deposit link created successfully, redirecting...",
      });
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onError: (error: any) => {
      setMessage({
        type: "error",
        message: error?.response?.data?.error.message || "An error occurred.",
      });
    },
  });

  const handleBuyCoins = useCallback(() => {
    setMessage(null);
    if (typeof coinAmount === "number" && coinAmount < 20) {
      setMessage({
        type: "error",
        message: "Amount must be greater than 20.",
      });
      return;
    }

    if (isPix && !cpfNumber) {
      setMessage({
        type: "error",
        message: "CPF Number is required for PIX payments.",
      });
      return;
    }

    if (!firstName || !lastName) {
      setMessage({
        type: "error",
        message: "First and Last Name are required for Credit Card payments.",
      });
      return;
    }

    if (!email) {
      setMessage({
        type: "error",
        message: "Email is required.",
      });
      return;
    }

    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      setMessage({
        type: "error",
        message: "Please enter a valid email address.",
      });

      return;
    }

    if (typeof coinAmount === "number" && isPix) {
      handleNicheclearDeposit.mutate({
        paymentMethod: "PIX",
        amount: coinAmount,
        firstName,
        lastName,
        email,
        documentNumber: cpfNumber,
        region: region,
      });
    } else if (typeof coinAmount === "number") {
      handleNicheclearDeposit.mutate({
        paymentMethod: method || "BASIC_CARD",
        amount: coinAmount,
        firstName,
        lastName,
        email,
        region: region,
      });
    }
  }, [
    coinAmount,
    cpfNumber,
    firstName,
    lastName,
    email,
    isPix,
    region,
    handleNicheclearDeposit,
  ]);

  const clearOnBack = () => {
    setCoinAmount(0);
    setFirstName("");
    setLastName("");
    setEmail("");
    setCpfNumber("");
    setMessage(null);
    onBack();
  };
  if (!toggled) return null;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex w-full flex-col">
        <Button
          variant="secondary"
          className="w-fit px-3"
          onClick={() => clearOnBack()}
        >
          <ChevronLeft className="-ml-1" />
          Back
        </Button>
      </div>
      <div className="flex flex-col gap-6">
        <div className="flex w-full items-center justify-between">
          <span className="text-sm font-semibold text-light-3">Fiat</span>
          <span className="text-[10px] font-light text-light-3">
            PROVIDED BY NICHECLEAR
          </span>
        </div>
        <div className="flex w-full flex-col items-center gap-3">
          <div className="flex w-full items-center gap-4">
            <Input
              variant={"tertiary"}
              value={coinAmount}
              onChange={onCoinAmountChange}
              type="number"
              className="h-12 w-full font-semibold text-light-2 placeholder:font-semibold placeholder:text-light-4"
              placeholder="0.00"
              icon={Coin}
              data-clarity-mask="true"
            />

            <div className="text-sm text-light-2">=</div>
            <Input
              variant={"tertiary"}
              value={fiatAmount}
              onChange={onFiatAmountChange}
              type="number"
              className="h-12 w-full font-semibold text-light-2 placeholder:font-semibold placeholder:text-light-4"
              placeholder="0.00"
              icon={() => (
                <span className="ml-2 text-sm font-semibold text-yellow-1">
                  $
                </span>
              )}
              data-clarity-mask="true"
            />
          </div>
          <div className="flex w-full items-center justify-between text-xs font-medium text-light-4">
            <span>Min. 20 / Max. 1000</span>
            <span className="flex items-center gap-1 text-light-4">
              $1 = <Coin />
              1.64
            </span>
          </div>
        </div>
        {isPix && (
          <div className="flex w-full gap-2.5">
            <div className="flex w-full flex-col gap-3">
              <span className="text-xs font-semibold text-light-3">
                CPF Number
              </span>
              <Input
                variant={"tertiary"}
                value={cpfNumber}
                className="] h-12 w-full font-semibold text-light-2 placeholder:font-semibold placeholder:text-light-4"
                placeholder="CPF Number"
                onChange={(e) => setCpfNumber(e.target.value)}
                data-clarity-mask="true"
              />
            </div>
          </div>
        )}

        <div className="flex w-full gap-2.5">
          <div className="flex w-full flex-col gap-3">
            <span className="text-xs font-semibold text-light-3">
              First Name
            </span>
            <Input
              variant={"tertiary"}
              value={firstName}
              className="h-12"
              placeholder="John"
              onChange={(e) => setFirstName(e.target.value)}
              data-clarity-mask="true"
            />
          </div>
          <div className="flex w-full flex-col gap-3">
            <span className="text-xs font-semibold text-light-3">
              Last Name
            </span>
            <Input
              variant={"tertiary"}
              value={lastName}
              className="h-12"
              placeholder="Doe"
              onChange={(e) => setLastName(e.target.value)}
              data-clarity-mask="true"
            />
          </div>
        </div>
        <div className="flex w-full flex-col gap-3">
          <span className="text-xs font-semibold text-light-3">Email</span>
          <Input
            variant={"tertiary"}
            value={email}
            className="h-12"
            placeholder="email@example.com"
            onChange={(e) => setEmail(e.target.value)}
            data-clarity-mask="true"
          />
        </div>

        {message && (
          <div
            className={cn(
              "flex h-fit w-full items-center justify-between p-4 rounded",
              message?.type === "error"
                ? "bg-gradient-to-r from-[#3c1d1d] to-[#311b1b] text-red-1"
                : "bg-gradient-to-r from-[#132618] to-[#202430] text-green-1",
            )}
          >
            <div className="flex w-full items-center gap-2">
              <Check />
              {message?.message && (
                <div className="flex w-full flex-row items-center gap-1 text-sm font-semibold">
                  <span>{message.message}</span>
                  {message.message.includes("KYC") && (
                    <Link href="/profile?tab=kyc" onClick={closeModal} passHref>
                      <span className="cursor-pointer text-[.75rem] text-yellow-3 underline">
                        Click here to get verified.
                      </span>
                    </Link>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
        <div className="flex h-fit w-full items-center gap-2 rounded-lg border-2 border-dashed border-light-5 bg-dark-1 p-4">
          <Info className="!size-5 text-light-4" />
          <span className="text-sm font-medium text-light-4">
            Payment methods on NicheClear may carry a processing fee.
          </span>
        </div>
        <div className="flex w-full flex-col gap-3">
          <span className="text-xs font-medium text-light-3">You receive</span>
          <div className="flex h-fit w-full items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5">
                <Coin className="size-3.5" />
                <span className="font-bold leading-6 text-white">
                  {coinAmount}
                </span>
              </div>
              <span className="text-sm font-medium leading-none text-light-2">
                ${coinAmount !== "" && (coinAmount / rate).toFixed(2)}
              </span>
            </div>
            <Button
              className="h-12 w-fit px-4 text-sm font-bold"
              onClick={handleBuyCoins}
              loading={handleNicheclearDeposit.isPending}
            >
              Buy {coinAmount} Coins
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CashierCardInfo;
