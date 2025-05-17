"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { Modal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import { useSkinsbackContext } from "@/contexts/SkinsbackContext";
import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";
import { makeSkinsbackDeposit } from "@/features/skinsback/domains";
import type { SkinsbackGame } from "@/features/skinsback/types";
import { getMethods, getRequiredWager } from "@/features/wallet/domain";
import type {
  WalletCryptoMethodType,
  WalletMethodType,
} from "@/features/wallet/types";
import { useModal } from "@/hooks/useModal";
import CloseIcon from "@/icons/close.svg";
import { cn } from "@/lib/utils";
import { ButtonContexts, ButtonTypes } from "@/types/google";
import { trackButtonClick } from "@/utils/google";
import { isBrowser } from "@/utils/is-browser";

import { Tabs } from "../tabs";
import CryptoDeposit from "./cashier-deposit-crypto";
import PlayRequired from "./cashier-play-required";
import ProviderCard from "./cashier-provider-card";
import RedeemCode from "./cashier-redeem-code";
import CryptoWithdraw from "./cashier-withdraw-crypto";

const Cashier = () => {
  const cashierModal = useModal(EModalType.CASHIER);

  const [methods, setMethods] = useState<WalletMethodType[]>([]);

  const router = useRouter();

  const [cashierType, setCashierType] = useState<"DEPOSIT" | "WITHDRAW">();
  const [currentMethodId, setCurrentMethodId] = useState<string>();
  const [giftcardsToggle, setGiftcardsToggle] = useState(false);

  const {
    setGame,
    setPage,
    setSearch,
    setMaxPrice,
    setMinPrice,
    setSort,
    removeAllFromCart,
  } = useSkinsbackContext();

  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));

  const { data: walletMethods } = useQuery({
    queryKey: ["GET_METHODS"],
    queryFn: getMethods,
  });

  const { data: wagerLock } = useQuery({
    queryKey: ["GET_WAGER_LOCK"],
    queryFn: getRequiredWager,
    enabled: !!me,
  });

  const wagerLockEnabled = useMemo(() => {
    if (wagerLock?.data) {
      return (
        cashierModal.data?.type === "WITHDRAW" &&
        wagerLock.data.wagerToWithdraw > wagerLock.data.wagered
      );
    }
    return false;
  }, [wagerLock, cashierModal.data]);

  const cryptoMethods = useMemo(() => {
    const filteredMethods = methods.filter(
      (method) => method.category === "CRYPTO",
    );

    return filteredMethods.reduce((acc, method) => {
      const existingMethod = acc.find(
        (m) => m.metadata.name === method.metadata.name,
      );

      if (existingMethod) {
        existingMethod.networks.push({
          id: method.id,
          name: method.metadata.network,
          icon: method.metadata.networkIcon,
          coinData: method.coinData,
          key: method.key,
        });
      } else {
        acc.push({
          ...method,
          networks: [
            {
              id: method.id,
              name: method.metadata.network,
              icon: method.metadata.networkIcon,
              coinData: method.coinData,
              key: method.key,
            },
          ],
        });
      }

      return acc;
    }, [] as WalletCryptoMethodType[]);
  }, [methods]);

  const currentMethod = useMemo(() => {
    const foundMethod = methods.find((method) => method.id === currentMethodId);

    if (foundMethod?.category === "CRYPTO") {
      return cryptoMethods.find(
        (method) => method.id === currentMethodId,
      ) as WalletCryptoMethodType;
    }

    return foundMethod;
  }, [methods, currentMethodId, cryptoMethods]);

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

  const handleCryptoProvider = async (method: WalletMethodType) => {
    trackButtonClick({
      button_type:
        cashierModal.data?.type === "DEPOSIT"
          ? ButtonTypes.DEPOSIT
          : ButtonTypes.WITHDRAW,
      button_context: ButtonContexts.MODAL,
      mode: method.key,
    });

    setCashierType(cashierModal.data?.type);
    setCurrentMethodId(method.id);
  };

  const handleSkinsProvider = async (method: WalletMethodType) => {
    trackButtonClick({
      button_type:
        cashierModal.data?.type === "DEPOSIT"
          ? ButtonTypes.DEPOSIT
          : ButtonTypes.WITHDRAW,
      button_context: ButtonContexts.MODAL,
      mode: method.key,
    });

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

  return (
    <Modal
      className="flex size-full !max-w-[920px] bg-dark-2 p-0"
      layoutClassName=" block absolute "
      isOpen={cashierModal.isOpen}
      onClose={() => {
        if (document.activeElement?.role === "combobox") {
          return;
        }
        cashierModal.closeModal();
      }}
      showHeader={false}
    >
      <div
        className={cn(
          "relative flex flex-row size-full max-md:flex-col h-full",
          cashierType === "WITHDRAW" && "flex-col",
        )}
      >
        {giftcardsToggle ? (
          <GiftCards
            giftcardsToggle={giftcardsToggle}
            setGiftcardsToggle={setGiftcardsToggle}
          />
        ) : (
          <div className="flex w-full flex-col gap-6 p-6">
            <div className="flex items-center justify-between">
              <span className="text-lg font-semibold text-white">Wallet</span>
              <div
                className="cursor-pointer text-foreground transition-colors hover:text-yellow-2"
                onClick={() => {
                  cashierModal.closeModal();
                }}
              >
                <CloseIcon className="size-[12px]" />
              </div>
            </div>
            <Tabs
              tabs={[
                {
                  name: "Deposit",
                },
                {
                  name: "Withdraw",
                },
              ]}
              buttonVariant="green"
              containerClassName="w-full"
              tabsClassName="w-full"
              showContent={false}
              currentIndex={cashierModal.data?.type === "DEPOSIT" ? 0 : 1}
              onTabChange={(index) => {
                cashierModal.openModal({
                  type: index === 0 ? "DEPOSIT" : "WITHDRAW",
                });

                setCashierType(index === 0 ? "DEPOSIT" : "WITHDRAW");
                setCurrentMethodId("");
              }}
            />

            {(!wagerLockEnabled || cashierModal.data?.type === "DEPOSIT") && (
              <div className="flex size-full flex-col gap-6 transition-all duration-300 ease-in-out">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between text-sm font-semibold text-light-3">
                    <span>Skins</span>
                    <span className="text-[10px] uppercase text-light-4">
                      Provided by Skinsback
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-3 ">
                    {methods
                      .filter((method) => method.category === "SKINS")
                      .map((method) => {
                        return (
                          <ProviderCard
                            key={method.id}
                            logo={method.metadata?.icon}
                            name={method.metadata?.name}
                            disabled={method.disabledCashierMethods.includes(
                              cashierModal.data?.type,
                            )}
                            onClick={() => handleSkinsProvider(method)}
                          />
                        );
                      })}
                  </div>
                </div>
                {cashierModal.data?.type === "DEPOSIT" && (
                  <div className="flex animate-fade-in flex-col gap-4">
                    <span className="text-sm font-semibold text-light-3">
                      Fiat
                    </span>
                    <div className="grid grid-cols-3 gap-3 max-md:grid-cols-1">
                      {methods
                        .filter((method) => method.category === "FIAT")
                        .map((method) => {
                          return (
                            <ProviderCard
                              key={method.id}
                              logo={method.metadata?.icon}
                              name={method.metadata.name}
                              disabled={method.disabledCashierMethods.includes(
                                cashierModal.data?.type,
                              )}
                              onClick={() => {
                                if (method.key === "GIFT_CARD" && isBrowser()) {
                                  // handleGiftcardsToggle();
                                } else {
                                  handleSkinsProvider(method);
                                }
                              }}
                            />
                          );
                        })}
                    </div>
                  </div>
                )}
                <div className="flex animate-fade-in flex-col gap-4">
                  <span className="text-sm font-semibold text-light-3">
                    Crypto
                  </span>
                  <div className="grid grid-cols-5 gap-3 max-md:grid-cols-2 max-md:[&>div:last-child]:col-span-2">
                    {cryptoMethods.map((method, index) => {
                      return (
                        <ProviderCard
                          key={index}
                          logo={method.metadata?.icon}
                          name={method.metadata.name}
                          active={currentMethodId === method.id}
                          disabled={method.disabledCashierMethods.includes(
                            cashierModal.data?.type,
                          )}
                          onClick={() => handleCryptoProvider(method)}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {wagerLock?.data && wagerLockEnabled && (
              <PlayRequired
                wagered={wagerLock.data.wagered}
                wagerToWithdraw={wagerLock.data.wagerToWithdraw}
              />
            )}

            {cashierModal.data?.type === "DEPOSIT" && <RedeemCode />}
          </div>
        )}

        {cashierModal.data?.type === "WITHDRAW" &&
          currentMethod?.category === "CRYPTO" && (
            <CryptoWithdraw method={currentMethod as WalletCryptoMethodType} />
          )}

        {cashierModal.data?.type === "DEPOSIT" &&
          currentMethod?.category === "CRYPTO" && (
            <CryptoDeposit method={currentMethod as WalletCryptoMethodType} />
          )}
      </div>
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
            onClick={() => {
              trackButtonClick({
                button_type: ButtonTypes.DEPOSIT,
                button_context: ButtonContexts.MODAL,
                mode: variant.name,
              });
              window.open(variant.link, "_blank");
            }}
          />
        ))}
      </div>
    </div>
  );
};

export { Cashier };
