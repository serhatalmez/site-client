"use client";

import { Trans } from "@lingui/react/macro";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import type { ComponentType } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { FixedSizeListProps } from "react-window";

import { FixedSizeList as _FixedSizeList } from "react-window";
import { useShallow } from "zustand/react/shallow";

import { Modal } from "@/components/modal";
import SwappedIframe from "@/components/modals/cashier-modals/cashier-swapped-iframe";
import { useSkinsbackContext } from "@/contexts/SkinsbackContext";
import { useDeviceSize } from "@/features/app/hooks/useMobile";
import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";
import { COUNTRIES } from "@/features/site/constants";
import { makeSkinsbackDeposit } from "@/features/skinsback/domains";
import type { SkinsbackGame } from "@/features/skinsback/types";
import { getMethods, getRequiredWager } from "@/features/wallet/domain";
import type {
  CryptoTransactionMetadataInterface,
  FeaturedAndNormalMethodInterface,
  MethodType,
  WalletCryptoMethodType,
  WalletMethodsType,
} from "@/features/wallet/types";
import { useModal } from "@/hooks/useModal";
import CloseIcon from "@/icons/close.svg";
import DepositIcon from "@/icons/deposit.svg";
import WithdrawIcon from "@/icons/withdraw.svg";
import { cn } from "@/lib/utils";
import { ButtonContexts, ButtonTypes } from "@/types/google";
import { trackButtonClick } from "@/utils/google";

import { Tabs } from "../tabs";
import { Button } from "../ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import AffiliateCode from "./cashier-modals/cashier-affiliate-code";
import CashierCardInfo from "./cashier-modals/cashier-card-info";
import CryptoDeposit from "./cashier-modals/cashier-deposit-crypto";
import GiftCards from "./cashier-modals/cashier-giftcards";
import PaymentCategory from "./cashier-modals/cashier-payment-category";
import PlayRequired from "./cashier-modals/cashier-play-required";
import ProviderCard from "./cashier-modals/cashier-provider-card";
import CryptoWithdraw from "./cashier-modals/cashier-withdraw-crypto";
import CashierDeposit from "./cashier-modals/tabs/cashier-deposit";
import CashierPromocode from "./cashier-modals/tabs/cashier-promocode";
import CashierWithdraw from "./cashier-modals/tabs/cashier-withdraw";

const FixedSizeList =
  _FixedSizeList as unknown as ComponentType<FixedSizeListProps>;

// SUGGESTIONS:
// - Consider splitting this file into smaller subcomponents for each payment type/modal section.
// - Move all handler functions outside the render for better memoization.
// - Consider using Zustand or Context for cashierType/currentMethodId if used globally.
// - Use a single handler for provider selection, passing category as param.

const Cashier = () => {
  const ref = useRef<HTMLDivElement>(null);

  const { isMobile } = useDeviceSize();

  const cashierModal = useModal(EModalType.CASHIER);
  const { region: _region } = useAppStore(
    useShallow((state) => ({ region: state.region })),
  );
  const [region, setRegion] = useState<string>(_region);
  const [methods, setMethods] = useState<WalletMethodsType | null>(null);
  const [cashierType, setCashierType] = useState<
    "DEPOSIT" | "WITHDRAW" | "PROMOCODE"
  >(cashierModal.data?.type || "DEPOSIT");
  const [currentMethodId, setCurrentMethodId] = useState<string>();
  const router = useRouter();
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

  // Query wallet methods and wager lock
  const {
    data: walletMethods,
    isFetching: methodsFetching,
    isRefetching: methodsRefetching,
  } = useQuery({
    queryKey: ["GET_METHODS", region],
    queryFn: () => getMethods(region),
    enabled: !!region && !!me,
  });
  const methodsLoading = methodsFetching || methodsRefetching;

  const {
    data: wagerLock,
    isFetching: wagerLockFetching,
    isRefetching: wagerLockRefetching,
  } = useQuery({
    queryKey: ["GET_WAGER_LOCK"],
    queryFn: getRequiredWager,
    enabled: !!me && cashierType === "WITHDRAW" && cashierModal.isOpen,
  });

  const wagerLockLoading = wagerLockFetching || wagerLockRefetching;

  // Memoized values
  const currentRegion = useMemo(
    () => COUNTRIES.find((country) => country.code === region),
    [region],
  );

  const wagerLockEnabled = useMemo(() => {
    if (wagerLock?.data) {
      return (
        cashierType === "WITHDRAW" &&
        wagerLock.data.wagerToWithdraw > wagerLock.data.wagered
      );
    }
    return false;
  }, [wagerLock?.data, cashierType]);

  const cryptoMethods = useMemo(() => {
    const result: {
      featured: {
        group: {
          id: string;
          name: string;
          image: string;
          sortWeight: number;
        };
        methods: WalletCryptoMethodType[];
      }[];
      normal: WalletCryptoMethodType[];
    } = {
      featured: [],
      normal: [],
    };

    if (!methods?.CRYPTO) return result;

    const groupMethodsByNetwork = (
      methodsList: MethodType[],
    ): WalletCryptoMethodType[] => {
      return methodsList
        .filter((method) => method.category === "CRYPTO")
        .reduce((acc, method) => {
          const metadata =
            method.metadata as CryptoTransactionMetadataInterface;

          const existingMethod = acc.find(
            (m) => m.metadata.name === method.metadata.name,
          );

          if (existingMethod) {
            existingMethod.networks.push({
              id: method.id,
              name: metadata.network,
              icon: metadata.networkIcon,
              coinData: method.coinData,
              key: method.key,
            });
          } else {
            acc.push({
              ...method,
              networks: [
                {
                  id: method.id,
                  name: metadata.network,
                  icon: metadata.networkIcon,
                  coinData: method.coinData,
                  key: method.key,
                },
              ],
            } as WalletCryptoMethodType);
          }

          return acc;
        }, [] as WalletCryptoMethodType[]);
    };

    for (const featuredGroup of methods.CRYPTO.featured) {
      const groupedMethods = groupMethodsByNetwork(featuredGroup.methods);
      result.featured.push({
        group: featuredGroup.group,
        methods: groupedMethods,
      });
    }

    result.normal = groupMethodsByNetwork(methods.CRYPTO.normal);

    return result;
  }, [methods]);

  const currentMethod = useMemo(() => {
    if (!methods) return undefined;

    const allMethods = Object.values(methods)
      .filter(Boolean)
      .flatMap((category) => [
        ...category.featured.flatMap((group) => group.methods),
        ...category.normal,
      ]);

    const foundMethod = allMethods.find(
      (method) => method.id === currentMethodId,
    );

    if (foundMethod?.category === "CRYPTO") {
      return [
        ...cryptoMethods.featured.flatMap((group) => group.methods),
        ...cryptoMethods.normal,
      ].find((method) =>
        method.networks.some((network) => network.id === currentMethodId),
      ) as WalletCryptoMethodType;
    }

    return foundMethod;
  }, [methods, currentMethodId, cryptoMethods]);

  // Mutations
  const handleSkinsbackDeposit = useMutation({
    mutationFn: makeSkinsbackDeposit,
    mutationKey: ["MAKE_SKINSBACK_DEPOSIT"],
    onSuccess: (data) => {
      if (!data.data) return;
      window.open(data.data.url, "_blank");
    },
  });

  const redirectToDepositTab = (groupId?: string, providerId?: string) => {
    setCashierType("DEPOSIT");
    let targetMethodId = "";

    if (groupId && providerId && methods?.FIAT?.featured) {
      const targetGroup = methods.FIAT.featured.find(
        (g) => g.group.id === groupId,
      );
      if (targetGroup) {
        const targetMethod = targetGroup.methods.find(
          (m) => m.provider === providerId,
        );
        if (targetMethod) {
          targetMethodId = targetMethod.id;
        }
      }
    }

    setCurrentMethodId(targetMethodId);
  };

  // Effects
  useEffect(() => {
    if (walletMethods && walletMethods.data) setMethods(walletMethods.data);
  }, [walletMethods]);

  useEffect(() => {
    if (cashierModal.isOpen)
      setCashierType(cashierModal.data?.type || "DEPOSIT");
  }, [cashierModal.isOpen, cashierModal.data]);

  useEffect(() => {
    setRegion(_region);
  }, [_region]);

  useEffect(() => {
    if (!isMobile || !cashierModal.isOpen) return;
    if (currentMethodId !== undefined) {
      const container = ref.current;
      if (!container) return;
      setTimeout(() => {
        container.scrollTo({ top: container.scrollHeight, behavior: "smooth" });
      }, 100);
    }
  }, [isMobile, cashierModal.isOpen, currentMethodId]);

  // Handlers (memoized)
  const handleProvider = useMemo(
    () => ({
      crypto: (method: MethodType) => {
        if (currentMethod?.id === method.id) {
          setCurrentMethodId("");
          return;
        }
        trackButtonClick({
          button_type:
            cashierType === "DEPOSIT"
              ? ButtonTypes.DEPOSIT
              : ButtonTypes.WITHDRAW,
          button_context: ButtonContexts.MODAL,
          mode: method.key,
        });
        setCashierType(cashierType);
        setCurrentMethodId(method.id);

        if (isMobile) {
          //scroll to bottom on modal
          setTimeout(() => {
            ref.current?.scrollTo({
              top: ref.current.scrollHeight,
              behavior: "smooth",
            });
          }, 100);
        }
      },
      skins: (method: MethodType) => {
        trackButtonClick({
          button_type:
            cashierType === "DEPOSIT"
              ? ButtonTypes.DEPOSIT
              : ButtonTypes.WITHDRAW,
          button_context: ButtonContexts.MODAL,
          mode: method.key,
        });
        cashierModal.closeModal();
        if (cashierType === "DEPOSIT") {
          handleSkinsbackDeposit.mutate(
            method.key.toLowerCase() as SkinsbackGame,
          );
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
      },
      fiat: (method: MethodType) => {
        trackButtonClick({
          button_type:
            cashierType === "DEPOSIT"
              ? ButtonTypes.DEPOSIT
              : ButtonTypes.WITHDRAW,
          button_context: ButtonContexts.MODAL,
          mode: method.key,
        });
        setCashierType(cashierType);
        setCurrentMethodId(method.id);
      },
    }),
    [
      currentMethod?.id,
      cashierType,
      isMobile,
      cashierModal,
      handleSkinsbackDeposit,
      setGame,
      setPage,
      setSearch,
      setMinPrice,
      setMaxPrice,
      setSort,
      removeAllFromCart,
      router,
    ],
  );

  return (
    <Modal
      isOpen={cashierModal.isOpen}
      onClose={() => {
        if (document.activeElement?.role === "combobox") return;
        setCurrentMethodId("");
        cashierModal.closeModal();
      }}
      showHeader={true}
      title={<Trans id="cashier.tittle.1">Wallet</Trans>}
      className="max-w-[850px] overflow-visible p-0! md:min-w-[850px]"
      contentClassName="p-0 overflow-visible!"
      fixed
      right={
        <Select value={region} onValueChange={setRegion}>
          <SelectTrigger className="h-8 basis-auto" variant="dark">
            <SelectValue asChild>
              <span className="text-sm font-semibold">
                <span className="mr-2">{currentRegion?.emoji}</span>
                {currentRegion?.name}
              </span>
            </SelectValue>
          </SelectTrigger>
          <SelectContent className="w-[300px]!">
            <FixedSizeList
              width={"100%"}
              height={400}
              itemCount={COUNTRIES.length}
              itemSize={40}
            >
              {({ index, style }) => (
                <SelectItem
                  key={COUNTRIES[index].code}
                  value={COUNTRIES[index].code}
                  icon={<span>{COUNTRIES[index].emoji}</span>}
                  style={{ ...style }}
                >
                  {COUNTRIES[index].name}
                </SelectItem>
              )}
            </FixedSizeList>
          </SelectContent>
        </Select>
      }
      ref={ref}
    >
      <div
        className={cn(
          "relative flex size-full h-full max-md:flex-col overflow-y-auto md:max-h-[90vh] max-md:max-h-[calc(100dvh-15rem)]",
          cashierType === "WITHDRAW" && "flex-col",
        )}
      >
        <div className="mt-4 flex w-full flex-col gap-4">
          <div className="flex w-full flex-col gap-4 p-4 pt-0">
            {currentMethod?.subCategory !== "GIFTCARD" &&
              (currentMethod?.category !== "CRYPTO" ||
                cashierType !== "WITHDRAW") && (
                <Tabs
                  tabs={[
                    {
                      name: <Trans id="cashier.tittle.2">Deposit</Trans>,
                      content: (
                        <CashierDeposit
                          data={{
                            methods,
                            handleProvider,
                            currentMethodId,
                            currentMethod,
                            cryptoMethods,
                          }}
                        />
                      ),
                    },
                    {
                      name: <Trans id="cashier.tittle.3">Withdraw</Trans>,
                      content: (
                        <>
                          {!wagerLockEnabled && !wagerLockLoading && (
                            <CashierWithdraw
                              data={{
                                methods,
                                handleProvider,
                                currentMethodId,
                                currentMethod,
                                cryptoMethods,
                              }}
                            />
                          )}
                        </>
                      ),
                    },
                    {
                      name: <Trans id="cashier.tittle.4">Promocode</Trans>,
                      content: (
                        <CashierPromocode
                          redirectToDepositTab={redirectToDepositTab}
                        />
                      ),
                    },
                  ]}
                  buttonClassName="h-9"
                  currentIndex={
                    cashierType === "DEPOSIT"
                      ? 0
                      : cashierType === "WITHDRAW"
                        ? 1
                        : 2
                  }
                  onTabChange={(index) => {
                    console.log("Tab changed to index:", index);
                    setCashierType(
                      index === 0
                        ? "DEPOSIT"
                        : index === 1
                          ? "WITHDRAW"
                          : "PROMOCODE",
                    );
                    setCurrentMethodId("");
                  }}
                  showContent={
                    (!wagerLockEnabled && !wagerLockLoading) ||
                    cashierType === "DEPOSIT" ||
                    cashierType === "PROMOCODE"
                  }
                  selectedButtonClassName="bg-green-5"
                  variant="gray"
                />
              )}
            {cashierType === "WITHDRAW" && (
              <>
                {wagerLock?.data && wagerLockEnabled && (
                  <PlayRequired
                    wagered={wagerLock.data.wagered}
                    wagerToWithdraw={wagerLock.data.wagerToWithdraw}
                  />
                )}
              </>
            )}
            <GiftCards
              toggled={currentMethod?.subCategory === "GIFTCARD"}
              onBack={() => setCurrentMethodId("")}
              type={currentMethod?.provider}
              changeProvider={(methodName) => {
                const method = methods?.FIAT.featured
                  .flatMap((group) => group.methods)
                  .concat(methods?.FIAT.normal || [])
                  .find((m) => m.provider === methodName);

                console.log("Selected Giftcard Method:", method);
                if (method) handleProvider.fiat(method);
              }}
            />
            <CashierCardInfo
              toggled={currentMethod?.provider === "NICHECLEAR"}
              onBack={() => setCurrentMethodId("")}
              method={currentMethod?.key}
              region={region}
              closeModal={cashierModal.closeModal}
            />

            <SwappedIframe
              toggled={currentMethod?.provider === "SWAPPED"}
              onBack={() => {
                setCurrentMethodId("");
              }}
              method={currentMethod?.key}
              countryCode={region}
            />
          </div>
        </div>
        {cashierType === "WITHDRAW" && currentMethod?.category === "CRYPTO" && (
          <CryptoWithdraw
            method={currentMethod as WalletCryptoMethodType}
            onBack={() => setCurrentMethodId("")}
          />
        )}
        {cashierType === "DEPOSIT" && currentMethod?.category === "CRYPTO" && (
          <CryptoDeposit
            method={currentMethod as WalletCryptoMethodType}
            onBack={() => setCurrentMethodId("")}
          />
        )}
      </div>
    </Modal>
  );
};

export default Cashier;
