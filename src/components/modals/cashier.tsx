"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { twMerge } from "tailwind-merge";

import { Modal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import { EModalType } from "@/contexts/ModalContext";
import { useSkinsbackContext } from "@/contexts/SkinsbackContext";
import type { IWalletMethods } from "@/contexts/WalletContext/types";
import { useWalletContext } from "@/contexts/WalletContext/WalletContext";
import type { SkinsbackGame } from "@/features/skinsback/types";
import { redeemPromoCode } from "@/features/wallet/domain";
import { useModal } from "@/hooks/useModal";
import { isBrowser } from "@/utils/is-browser";

import { ProviderCard } from "./cashier-provider-card";

interface CryptoMethod {
  name: string;
  icon: string;
  disableDeposit: boolean;
  disableWithdraw: boolean;
  data: { network: string; method: IWalletMethods }[];
}

const Cashier = () => {
  const cashierModal = useModal(EModalType.CASHIER);
  const cryptoModal = useModal(EModalType.CRYPTO);

  const { methods, makeSkinsbackDeposit, getRequiredWager } =
    useWalletContext();
  const router = useRouter();
  const [wagered, setWagered] = useState<number>(0);
  const [wagerToWithdraw, setWagerToWithdraw] = useState<number>(1);
  const [wagerLock, setWagerLock] = useState<boolean>(false);
  const [wagerProgress, setWagerProgress] = useState<number>(0);
  const [redeemCode, setRedeemCode] = useState<string>("");
  const {
    setGame,
    setPage,
    setSearch,
    setMaxPrice,
    setMinPrice,
    setSort,
    removeAllFromCart,
  } = useSkinsbackContext();

  const [cryptoMethods, setCryptoMethods] = useState<CryptoMethod[]>([]);

  useEffect(() => {
    if (methods) {
      const cryptoMethods = methods.filter(
        (method) => method.providerKey === "CRYPTO",
      );

      const currentCryptoMethods: CryptoMethod[] = [];
      for (const method of cryptoMethods) {
        const name = method.name.split("_")[0];
        const network = method.name.slice(name.length + 1);

        const existingMethod = currentCryptoMethods.find(
          (cryptoMethod) => cryptoMethod.name === name,
        );

        if (existingMethod) {
          if (!method.disabledCashierMethods.includes("DEPOSIT")) {
            existingMethod.disableDeposit = false;
          }

          if (!method.disabledCashierMethods.includes("WITHDRAW")) {
            existingMethod.disableWithdraw = false;
          }

          existingMethod.data.push({ network, method });
        } else {
          currentCryptoMethods.push({
            name,
            disableDeposit: method.disabledCashierMethods.includes("DEPOSIT"),
            disableWithdraw: method.disabledCashierMethods.includes("WITHDRAW"),
            icon: method.icon,
            data: [{ network, method }],
          });
        }
      }

      currentCryptoMethods.sort((a, b) => a.name.localeCompare(b.name));

      for (const method of currentCryptoMethods) {
        method.data.sort((a, b) => a.network.localeCompare(b.network));
      }

      setCryptoMethods(currentCryptoMethods);
    }
  }, [methods]);

  useEffect(() => {
    if (cashierModal.data?.type === "WITHDRAW") {
      const fetchData = async () => {
        const response = await getRequiredWager();
        setWagered(response.wagered);
        setWagerToWithdraw(response.wagerToWithdraw);
        setWagerLock(response.wagered < response.wagerToWithdraw);
      };

      fetchData();
    }
  }, [
    wagered,
    wagerToWithdraw,
    wagerLock,
    cashierModal.data?.type,
    getRequiredWager,
  ]);

  useEffect(() => {
    if (wagered > 0 && wagerToWithdraw > 0) {
      setWagerProgress((wagered / wagerToWithdraw) * 100);
    }
  }, [wagered, wagerToWithdraw]);

  const handleCryptoProvider = async (method: CryptoMethod) => {
    cryptoModal.openModal({
      type: cashierModal.data?.type,
      method,
    });
  };

  const handleSkinsProvider = async (method: IWalletMethods) => {
    cashierModal.closeModal();
    if (cashierModal.data?.type === "DEPOSIT") {
      const data = await makeSkinsbackDeposit(
        method.key.toLowerCase() as SkinsbackGame,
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

  const handleRedeemCodeInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/[^a-zA-Z0-9]/g, "");
    value = value.slice(0, 16);
    const formattedValue = value.match(/.{1,4}/g)?.join("-") || value;
    setRedeemCode(formattedValue);
  };

  const handleRedeemCode = async () => {
    if (redeemCode.length === 19) {
      const response = await redeemPromoCode(redeemCode);
      if (response.success) {
        toast.success("Promo code redeemed successfully");
        cashierModal.closeModal();
      }
      setRedeemCode("");
    }
  };

  return (
    <Modal
      className="flex flex-col !justify-start border border-modal-b bg-gray-main lg:!max-w-md lg:rounded-xl"
      isOpen={cashierModal.isOpen}
      onClose={() => cashierModal.closeModal()}
      showHeader={false}
      title="Wallet"
    >
      <div className="flex size-full flex-col gap-3 py-4">
        <div className="flex items-center justify-between px-4">
          <div className="flex gap-2">
            <Image
              src="https://cdn.csgold.bet/assets/v2/cashier/wallet.svg"
              alt="Chips Icon"
              width={14}
              height={10}
            />
            <span className="hidden font-bold md:block">Wallet</span>
          </div>
          <div className="flex gap-1 rounded-lg border border-gray-lighter bg-gray-dark p-1">
            <Button
              variant="secondary"
              size="md"
              className={twMerge(
                "rounded-md h-8 shadow-none",
                cashierModal.data?.type !== "DEPOSIT" &&
                  "bg-[#15161E] border border-[#282B39]",
              )}
              onClick={() => cashierModal.openModal({ type: "DEPOSIT" })}
            >
              <span
                className={twMerge(
                  cashierModal.data?.type === "DEPOSIT" && "text-gold-main",
                )}
              >
                <Icons.Deposit />
              </span>
              <span
                className={twMerge(
                  "font-normal",
                  cashierModal.data?.type === "DEPOSIT" && "text-white",
                )}
              >
                Deposit
              </span>
            </Button>
            <Button
              variant="secondary"
              size="md"
              className={twMerge(
                "rounded-md h-8 shadow-none",
                cashierModal.data?.type !== "WITHDRAW" &&
                  "bg-[#15161E] border border-[#282B39]",
              )}
              onClick={() => cashierModal.openModal({ type: "WITHDRAW" })}
            >
              <span
                className={twMerge(
                  "rotate-180",
                  cashierModal.data?.type === "WITHDRAW" && "text-gold-main",
                )}
              >
                <Icons.Deposit />
              </span>
              <span
                className={twMerge(
                  "font-normal",
                  cashierModal.data?.type === "WITHDRAW" && "text-white",
                )}
              >
                Withdraw
              </span>
            </Button>
            <Button
              variant="secondary"
              size="icon"
              className="block h-8 rounded-md md:hidden"
              onClick={() => cashierModal.closeModal()}
            >
              X
            </Button>
          </div>
        </div>
        {(!wagerLock || cashierModal.data?.type === "DEPOSIT") && (
          <div className="flex w-full flex-col gap-3 px-4">
            <div className="flex flex-col pt-2">
              <span className="font-medium text-foreground">Steam Skins</span>
              <span className="mb-3 text-sm text-foreground/50">
                Provided by Skinsback
              </span>
              <div className="grid grid-cols-3 gap-4">
                {methods.map((method) => {
                  if (method.providerKey === "STEAM") {
                    return (
                      <ProviderCard
                        key={method.id}
                        logo={method.icon}
                        name={method.name}
                        disabled={method.disabledCashierMethods.includes(
                          cashierModal.data?.type,
                        )}
                        onClick={() => handleSkinsProvider(method)}
                      />
                    );
                  }
                })}
              </div>
            </div>
            {cashierModal.data?.type === "DEPOSIT" && (
              <div className="flex flex-col gap-3 pt-2">
                <span className="font-medium text-foreground">
                  Fiat Currency
                </span>
                <div className="grid grid-cols-3 gap-4">
                  {methods.map((method) => {
                    if (method.providerKey === "FIAT") {
                      return (
                        <ProviderCard
                          key={method.id}
                          logo={method.icon}
                          name={method.name}
                          disabled={method.disabledCashierMethods.includes(
                            cashierModal.data?.type,
                          )}
                          onClick={() => {
                            if (method.key === "GIFT_CARD" && isBrowser()) {
                              window.open(
                                "https://www.kinguin.net/c/294285/csgold",
                                "_blank",
                              );
                            } else {
                              handleSkinsProvider(method);
                            }
                          }}
                        />
                      );
                    }
                  })}
                </div>
              </div>
            )}
            <div className="flex flex-col gap-3 pt-2">
              <span className="font-medium text-foreground">
                Crypto Currencies
              </span>
              <div className="grid grid-cols-3 gap-4">
                {cryptoMethods
                  .filter((method) =>
                    cashierModal.data?.type === "DEPOSIT"
                      ? !method.disableDeposit
                      : !method.disableWithdraw,
                  )
                  .map((method) => {
                    return (
                      <ProviderCard
                        key={method.name}
                        logo={method.icon}
                        name={method.name}
                        disabled={false}
                        onClick={() => handleCryptoProvider(method)}
                      />
                    );
                  })}
              </div>
            </div>
          </div>
        )}
        {cashierModal.data?.type === "DEPOSIT" && (
          <div className="mb-2 mt-auto flex h-[50px] w-full flex-col gap-1 px-4 lg:my-2">
            <span className="text-xs font-medium text-foreground">
              Enter Code
            </span>
            <div className="flex size-full gap-4">
              <div className="flex size-full items-center rounded-md border border-gray-light bg-gray-main px-2">
                <input
                  type="text"
                  className="size-full text-xs"
                  placeholder="XXXX-XXXX-XXXX-XXXX"
                  color="#9999BB"
                  value={redeemCode}
                  onChange={handleRedeemCodeInput}
                />
              </div>
              <Button size="md" variant={"gold"} onClick={handleRedeemCode}>
                Redeem Giftcard
              </Button>
            </div>
          </div>
        )}
        {cashierModal.data?.type === "WITHDRAW" && wagerLock && (
          <div className="flex flex-col gap-1 px-4">
            <div className="wager-required-title">Play Required</div>
            <div className="wager-required-content">
              <span className="">
                We require you to play this amount one time before withdrawing
                to prevent abuse. For example if you deposit 50 gold you must
                play through with 50 gold before withdraws are available. For
                any questions please contact support.
              </span>

              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-center gap-1">
                  <div className="flex items-center gap-1">
                    <Icons.Coin />
                    <span>{wagered.toFixed(2)}</span>
                  </div>
                  <span>/</span>
                  <div className="flex items-center gap-1">
                    <Icons.Coin />
                    <span>{wagerToWithdraw.toFixed(2)}</span>
                  </div>
                </div>
                <div className="h-2 w-full rounded-md bg-dark-main">
                  <div
                    className="h-full rounded-md bg-primary"
                    style={{ width: `${wagerProgress}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};

export { Cashier };
export type { CryptoMethod };
