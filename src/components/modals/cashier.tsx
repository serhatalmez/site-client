"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import { Modal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import { useSkinsbackContext } from "@/contexts/SkinsbackContext";
import type { IWalletMethods } from "@/contexts/WalletContext/types";
import { EModalType } from "@/features/modal/types";
import { makeSkinsbackDeposit } from "@/features/skinsback/domains";
import type { SkinsbackGame } from "@/features/skinsback/types";
import {
  getMethods,
  getRequiredWager,
  redeemPromoCode,
} from "@/features/wallet/domain";
import { useModal } from "@/hooks/useModal";
import { isBrowser } from "@/utils/is-browser";

import { Tabs } from "../tabs";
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
  const [methods, setMethods] = useState<IWalletMethods[]>([]);
  // const { makeSkinsbackDeposit } = useWalletContext();

  const router = useRouter();
  const [wagered, setWagered] = useState<number>(0);
  const [wagerToWithdraw, setWagerToWithdraw] = useState<number>(1);
  const [wagerLock, setWagerLock] = useState<boolean>(false);
  const [wagerProgress, setWagerProgress] = useState<number>(0);
  const [redeemCode, setRedeemCode] = useState<string>("");
  const [giftcardsToggle, setGiftcardsToggle] = useState<boolean>(false);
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

  const { data: walletMethods } = useQuery({
    queryKey: ["GET_METHODS"],
    queryFn: getMethods,
  });

  const handleSkinsbackDeposit = useMutation({
    mutationFn: makeSkinsbackDeposit,
    mutationKey: ["MAKE_SKINSBACK_DEPOSIT"],
    onSuccess: (data) => {
      window.open(data.data.url, "_blank");
    },
  });

  useEffect(() => {
    if (walletMethods) {
      setMethods(walletMethods.data);
    }
  }, [walletMethods]);

  useEffect(() => {
    if (methods) {
      const cryptoMethods = methods.filter(
        (method) => method.providerKey === "CRYPTO",
      );

      const currentCryptoMethods: CryptoMethod[] = [];
      for (const method of cryptoMethods) {
        if (method.metadata?.type === "CRYPTO") {
          const name = method.name;
          const network = method.metadata.network;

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
              disableWithdraw:
                method.disabledCashierMethods.includes("WITHDRAW"),
              icon: method.icon,
              data: [{ network, method }],
            });
          }
        }
      }

      currentCryptoMethods.sort((a, b) => a.name.localeCompare(b.name));

      for (const method of currentCryptoMethods) {
        method.data.sort((a, b) => a.network.localeCompare(b.network));
      }

      setCryptoMethods(currentCryptoMethods);
    }
  }, [methods]);

  const fetchWager = useMutation({
    mutationFn: getRequiredWager,
    mutationKey: ["GET_REQUIRED_WAGER"],
    onSuccess: (data) => {
      setWagered(data.data.wagered);
      setWagerToWithdraw(data.data.wagerToWithdraw);
      setWagerLock(data.data.wagered < data.data.wagerToWithdraw);
    },
  });

  useEffect(() => {
    fetchWager.mutate();
    if (cashierModal.data?.type === "WITHDRAW") {
    }

    return () => {
      setGiftcardsToggle(false);
    };
  }, []);

  useEffect(() => {
    if (wagered > 0 && wagerToWithdraw > 0) {
      setWagerProgress((wagered / wagerToWithdraw) * 100);
    }
  }, [wagered, wagerToWithdraw]);

  const handleCryptoProvider = async (method: CryptoMethod) => {
    cryptoModal.openModal({
      type: cashierModal.data?.type,
      method: method,
    });
  };

  const handleSkinsProvider = async (method: IWalletMethods) => {
    cashierModal.closeModal();
    if (cashierModal.data?.type === "DEPOSIT") {
      handleSkinsbackDeposit.mutate(method.key.toLowerCase() as SkinsbackGame);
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

  const handleGiftcardsToggle = () => {
    setGiftcardsToggle(!giftcardsToggle);
  };

  return (
    <Modal
      className="flex flex-col !justify-start border border-modal-b bg-gray-main lg:!max-w-md lg:rounded-xl"
      isOpen={cashierModal.isOpen}
      onClose={() => cashierModal.closeModal()}
      showHeader={false}
      title="Wallet"
    >
      {giftcardsToggle ? (
        <GiftCards
          giftcardsToggle={giftcardsToggle}
          setGiftcardsToggle={setGiftcardsToggle}
        />
      ) : (
        <div className="flex size-full flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <Image
                src="https://cdn.csgold.bet/assets/v2/cashier/wallet.svg"
                alt="Chips Icon"
                width={24}
                height={14}
              />
              <span className="hidden font-semibold md:block">Wallet</span>
            </div>
            <div className="flex w-2/3 gap-1">
              <Tabs
                tabs={[
                  {
                    name: "Deposit",
                    icon: <Icons.Deposit />,
                    content: <></>,
                  },
                  {
                    name: "Withdraw",
                    icon: <Icons.Withdraw />,
                    content: <></>,
                  },
                ]}
                showContent={false}
                currentIndex={cashierModal.data?.type === "DEPOSIT" ? 0 : 1}
                onTabChange={(index) => {
                  cashierModal.openModal({
                    type: index === 0 ? "DEPOSIT" : "WITHDRAW",
                  });
                }}
              />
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
            <div className="flex w-full flex-col gap-3 ">
              <div className="flex flex-col pt-2">
                <span className="font-medium text-foreground">Skins</span>
                <span className="mb-3 text-sm text-foreground/50">
                  Provided by Skinsback
                </span>
                <div className="grid grid-cols-3 gap-4">
                  {methods.map((method) => {
                    if (method.providerKey === "SKINSBACK") {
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
                  <span className="font-medium text-foreground">Fiat</span>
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
                                handleGiftcardsToggle();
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
                <span className="font-medium text-foreground">Crypto</span>
                <div className="grid grid-cols-3 gap-4">
                  {cryptoMethods.map((method) => {
                    return (
                      <ProviderCard
                        key={method.name}
                        logo={method.icon}
                        name={method.name}
                        disabled={
                          cashierModal.data?.type === "DEPOSIT"
                            ? method.disableDeposit
                            : method.disableWithdraw
                        }
                        onClick={() => handleCryptoProvider(method)}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          )}
          {cashierModal.data?.type === "DEPOSIT" && (
            <div className="mb-2 mt-auto flex h-[50px] w-full flex-col gap-1  lg:my-2">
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
                <Button size="md" onClick={handleRedeemCode}>
                  Redeem Giftcard
                </Button>
              </div>
            </div>
          )}
          {cashierModal.data?.type === "WITHDRAW" && wagerLock && (
            <div className="flex flex-col gap-1 ">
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
      )}
    </Modal>
  );
};

interface IGiftCardsProps {
  giftcardsToggle: boolean;
  setGiftcardsToggle: (value: boolean) => void;
}

const GiftCards = ({
  giftcardsToggle,
  setGiftcardsToggle,
}: IGiftCardsProps) => {
  const giftcardVariants = [
    {
      logo: "/assets/v2/cashier/providers-new/giftcards/giftcard-code-5.png",
      link: "https://www.kinguin.net/category/294287/csgold-5-gift-card",
      name: "$5 Giftcard",
    },
    // {
    //   logo: "/assets/v2/cashier/providers-new/giftcards/giftcard-code-10.png",
    //   link: "",
    //   name: "$10 Giftcard",
    // },
    {
      logo: "/assets/v2/cashier/providers-new/giftcards/giftcard-code-25.png",
      link: "https://www.kinguin.net/category/294293/csgold-25-gift-card",
      name: "$25 Giftcard",
    },
    {
      logo: "/assets/v2/cashier/providers-new/giftcards/giftcard-code-50.png",
      link: "https://www.kinguin.net/category/294294/csgold-50-gift-card",
      name: "$50 Giftcard",
    },
    {
      logo: "/assets/v2/cashier/providers-new/giftcards/giftcard-code-100.png",
      link: "https://www.kinguin.net/category/294296/csgold-100-gift-card",
      name: "$100 Giftcard",
    },
    {
      logo: "/assets/v2/cashier/providers-new/giftcards/giftcard-code-250.png",
      link: "https://www.kinguin.net/category/294298/csgold-250-gift-card",
      name: "$250 Giftcard",
    },
    {
      logo: "/assets/v2/cashier/providers-new/giftcards/giftcard-code-500.png",
      link: "https://www.kinguin.net/category/294299/csgold-500-gift-card/",
      name: "$500 Giftcard",
    },
  ];

  return (
    <div className="flex flex-col gap-3 ">
      <div className="flex items-center justify-between">
        <span className="font-medium text-white">Giftcards</span>
        <Button variant="ghost" onClick={() => setGiftcardsToggle(false)}>
          Back
        </Button>
      </div>
      <div className="grid grid-cols-3 gap-4">
        {giftcardVariants.map((variant) => (
          <ProviderCard
            key={variant.name}
            logo={variant.logo}
            name={variant.name}
            giftcard
            onClick={() => window.open(variant.link, "_blank")}
          />
        ))}
      </div>
    </div>
  );
};

export { Cashier };
export type { CryptoMethod };
