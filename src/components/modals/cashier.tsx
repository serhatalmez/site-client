"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useShallow } from "zustand/react/shallow";

import { Modal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import { useSkinsbackContext } from "@/contexts/SkinsbackContext";
import type { IWalletMethods } from "@/contexts/WalletContext/types";
import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";
import { makeSkinsbackDeposit } from "@/features/skinsback/domains";
import type { SkinsbackGame } from "@/features/skinsback/types";
import {
  getMethods,
  getRequiredWager,
  redeemPromoCode,
} from "@/features/wallet/domain";
import { useModal } from "@/hooks/useModal";
import Coin from "@/icons/coin.svg";
import { cn } from "@/lib/utils";
import { ButtonContexts, ButtonTypes } from "@/types/google";
import { commafy } from "@/utils/commafy";
import { trackButtonClick } from "@/utils/google";
import { isBrowser } from "@/utils/is-browser";

import { Tabs } from "../tabs";
import { Input } from "../ui/input";
import { ProviderCard } from "./cashier-provider-card";
import { CashierProviderCrypto } from "./cashier-provider-crypto";

interface CryptoMethod {
  name: string;
  icon: string;
  disableDeposit: boolean;
  disableWithdraw: boolean;
  data: { network: string; method: IWalletMethods }[];
}

const Cashier = () => {
  const cashierModal = useModal(EModalType.CASHIER);

  const [methods, setMethods] = useState<IWalletMethods[]>([]);

  const router = useRouter();
  const [wagered, setWagered] = useState<number>(0);
  const [wagerToWithdraw, setWagerToWithdraw] = useState<number>(1);
  const [wagerLock, setWagerLock] = useState<boolean>(false);
  const [wagerProgress, setWagerProgress] = useState<number>(0);
  const [giftcardsToggle, setGiftcardsToggle] = useState<boolean>(false);
  const [cashierType, setCashierType] = useState<"DEPOSIT" | "WITHDRAW">();
  const [cashierMethod, setCashierMethod] = useState<CryptoMethod>();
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
  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));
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
    if (me) {
      fetchWager.mutate();
    }

    return () => {
      setGiftcardsToggle(false);
    };
  }, [me]);

  useEffect(() => {
    if (wagered > 0 && wagerToWithdraw > 0) {
      setWagerProgress((wagered / wagerToWithdraw) * 100);
    }
  }, [wagered, wagerToWithdraw]);

  const handleCryptoProvider = async (method: CryptoMethod) => {
    trackButtonClick({
      button_type:
        cashierModal.data?.type === "DEPOSIT"
          ? ButtonTypes.DEPOSIT
          : ButtonTypes.WITHDRAW,
      button_context: ButtonContexts.MODAL,
      mode: method.name,
    });

    setCashierType(cashierModal.data?.type);
    setCashierMethod(method);
  };

  const handleSkinsProvider = async (method: IWalletMethods) => {
    trackButtonClick({
      button_type:
        cashierModal.data?.type === "DEPOSIT"
          ? ButtonTypes.DEPOSIT
          : ButtonTypes.WITHDRAW,
      button_context: ButtonContexts.MODAL,
      mode: method.name,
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

  const handleGiftcardsToggle = () => {
    if (!giftcardsToggle) {
      trackButtonClick({
        button_type: ButtonTypes.DEPOSIT,
        button_context: ButtonContexts.MODAL,
        mode: "GIFT_CARD",
      });
    }
    setGiftcardsToggle(!giftcardsToggle);
  };

  return (
    <Modal
      className="flex size-full !max-w-[920px] bg-dark-2"
      layoutClassName=" block absolute "
      isOpen={cashierModal.isOpen}
      onClose={() => cashierModal.closeModal()}
      title="Wallet"
      disableXButton
      showHeader={false}
    >
      <div
        className={cn(
          "relative flex flex-row gap-6 size-full max-md:flex-col",
          cashierType === "WITHDRAW" && "flex-col",
        )}
      >
        <div className="flex w-full flex-col !justify-start gap-6 ">
          <div className="text-lg font-semibold">Cashier</div>
          {giftcardsToggle ? (
            <GiftCards
              giftcardsToggle={giftcardsToggle}
              setGiftcardsToggle={setGiftcardsToggle}
            />
          ) : (
            <div className="flex size-full flex-col gap-3 ">
              <Tabs
                tabs={[
                  {
                    name: "Deposit",
                    content: <></>,
                  },
                  {
                    name: "Withdraw",
                    content: <></>,
                  },
                ]}
                buttonVariant="green"
                containerClassName="w-full"
                buttonClassName="h-[42px]"
                tabsClassName="w-full"
                showContent={false}
                currentIndex={cashierModal.data?.type === "DEPOSIT" ? 0 : 1}
                onTabChange={(index) => {
                  cashierModal.openModal({
                    type: index === 0 ? "DEPOSIT" : "WITHDRAW",
                  });
                  setCashierType(index === 0 ? "DEPOSIT" : "WITHDRAW");
                  setCashierMethod(undefined);
                }}
              />
              {(!wagerLock || cashierModal.data?.type === "DEPOSIT") && (
                <div className="flex size-full flex-col gap-3 transition-all duration-300 ease-in-out">
                  <div className="flex flex-col pt-2">
                    <div className="flex items-center justify-between text-sm font-semibold text-light-2">
                      <span>Skins</span>
                      <span className="text-[10px] font-light uppercase text-light-3">
                        Provided by Skinsback
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-3 ">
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
                    <div className="flex animate-fade-in flex-col gap-3 pt-2 ">
                      <span className="text-sm font-semibold text-light-2">
                        Fiat
                      </span>
                      <div className="grid grid-cols-3 gap-3 max-md:grid-cols-1">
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
                                  if (
                                    method.key === "GIFT_CARD" &&
                                    isBrowser()
                                  ) {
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
                  <div className="flex animate-fade-in flex-col gap-3 pt-2">
                    <span className="text-sm font-semibold text-light-2">
                      Crypto
                    </span>
                    <div className="grid grid-cols-3 gap-3 max-md:grid-cols-2 max-md:[&>div:last-child]:col-span-2">
                      {cryptoMethods.map((method) => {
                        return (
                          <ProviderCard
                            key={method.name}
                            logo={method.icon}
                            name={method.name}
                            active={cashierMethod?.name === method.name}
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
              {cashierModal.data?.type === "DEPOSIT" && <RedeemCode />}
              {cashierModal.data?.type === "WITHDRAW" && wagerLock && (
                <div className="flex flex-col rounded bg-dark-2 p-6 shadow-dark-2-box">
                  <div className="text-lg font-semibold">Play Required</div>
                  <div className="text-foreground">
                    <span className="text-sm">
                      We require you to play this amount one time before
                      withdrawing to prevent abuse. For example if you deposit
                      50 gold you must play through with 50 gold before
                      withdraws are available. For any questions please contact
                      support.
                    </span>

                    <div className="flex flex-col gap-1.5 text-white">
                      <div className="flex items-center gap-2 text-left">
                        <div className="flex items-center gap-1.5">
                          <Coin className="size-4" />
                          <span>{commafy(wagered)}</span>
                        </div>
                        <span>/</span>
                        <div className="flex items-center gap-1.5">
                          <Coin className="size-4" />
                          <span>{commafy(wagerToWithdraw)}</span>
                        </div>
                      </div>
                      <div className="h-2 w-full rounded bg-dark-1">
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
        </div>
        {cashierType && cashierMethod && (
          <CashierProviderCrypto type={cashierType} method={cashierMethod} />
        )}
        <RedeemCode mobile />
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

const RedeemCode: React.FC<{ mobile?: boolean }> = ({ mobile }) => {
  const [redeemCode, setRedeemCode] = useState<string>("");
  const cashierModal = useModal(EModalType.CASHIER);

  const handleRedeemCodeInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/[^a-zA-Z0-9]/g, "");
    value = value.slice(0, 16);
    const formattedValue = value.match(/.{1,4}/g)?.join("-") || value;
    setRedeemCode(formattedValue);
  };

  const handleRedeemCode = async () => {
    if (redeemCode.length === 19) {
      trackButtonClick({
        button_type: ButtonTypes.DEPOSIT,
        button_context: ButtonContexts.MODAL,
        mode: "PROMO_CODE",
      });
      const response = await redeemPromoCode(redeemCode);
      if (response.success) {
        toast.success("Promo code redeemed successfully");
        cashierModal.closeModal();
      } else {
        toast.error("Invalid promo code");
      }
      setRedeemCode("");
    }
  };

  return (
    <div
      className={cn(
        "flex flex-col w-full gap-1 max-md:hidden animate-fade-in",
        mobile && "max-md:block md:hidden",
      )}
    >
      <span className="text-sm font-semibold text-light-2">Redeem Code</span>
      <div className="flex size-full items-center gap-3">
        <Input
          value={redeemCode}
          onChange={handleRedeemCodeInput}
          placeholder="XXXX-XXXX-XXXX-XXXX"
          className="h-12 bg-dark-4 font-semibold"
        />

        <Button variant="secondary" onClick={handleRedeemCode} className="h-12">
          Redeem
        </Button>
      </div>
    </div>
  );
};

export { Cashier };
export type { CryptoMethod };
