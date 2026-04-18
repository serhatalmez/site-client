import { useMutation, useQuery } from "@tanstack/react-query";
import { ChevronLeft, Loader2 } from "lucide-react";
import Image from "next/image";
import React, { useMemo, useState } from "react";
import toast from "react-hot-toast";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { WithdrawFeeLevelLabels } from "@/features/wallet/constants";
import {
  getEstimatedFee as getEstimatedFeeDomain,
  makeCryptoWithdraw as makeCryptoWithdrawDomain,
} from "@/features/wallet/domain";
import type { WalletCryptoMethodType } from "@/features/wallet/types";
import { WithdrawFeeLevelEnum } from "@/features/wallet/types";
import Coin from "@/icons/coin.svg";
import { commafy } from "@/utils/commafy";

import { CoinDisplayer } from "@/components/coin-displayer";
import { Tabs } from "../../tabs";
import WarningBanner from "./cashier-warning-banner";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import InfoFilled from "@/icons/info_filled.svg";

interface CryptoWithdrawProps {
  method: WalletCryptoMethodType;
  onBack: () => void;
}

const CryptoWithdraw: React.FC<CryptoWithdrawProps> = ({ method, onBack }) => {
  const makeCryptoWithdraw = useMutation({
    mutationFn: makeCryptoWithdrawDomain,
    mutationKey: ["MAKE_CRYPTO_WITHDRAW"],
  });

  console.log(method);

  const rate = useMemo(() => {
    if (method && method.coinData) {
      return method.coinData.coinPrice;
    }
    return 0;
  }, [method]);

  const [coinAmount, setCoinAmount] = useState<number>(0);
  const [selectedNetworkId, setSelectedNetworkId] = useState<string>(
    method.networks[0].id,
  );

  const selectedNetwork = useMemo(() => {
    return (
      method.networks.find((network) => network.id === selectedNetworkId) ||
      method.networks[0]
    );
  }, [method, selectedNetworkId]);

  const [feeLevel, setFeeLevel] = useState<WithdrawFeeLevelEnum>(
    WithdrawFeeLevelEnum.MEDIUM,
  );
  const [withdrawAddress, setWithdrawAddress] = useState<string>("");

  const estimatedFeeQuery = useQuery({
    queryKey: ["GET_ESTIMATED_FEE", method.key],
    queryFn: () => {
      if (!method.key) return null;
      return getEstimatedFeeDomain({
        key: method.key,
      });
    },
    enabled: !!method.key,
  });

  const estimatedFee = useMemo(() => {
    if (estimatedFeeQuery.data) {
      return estimatedFeeQuery.data.data;
    }
    return null;
  }, [estimatedFeeQuery.data]);

  const onCoinAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCoinAmount(parseFloat(e.target.value));
  };

  const handleWithdraw = () => {
    if (!method) return;

    makeCryptoWithdraw.mutate(
      {
        methodKey: selectedNetwork.key,
        amount: coinAmount,
        address: withdrawAddress,
        feeLevel: feeLevel,
      },
      {
        onSuccess: () => {
          toast.success("Withdrawal request sent successfully");
        },
      },
    );
  };

  const convertFee = (fee: number) => {
    return commafy(fee * rate);
  };

  return (
    <div className="-mt-4 flex size-full animate-slide-in-bottom flex-col gap-4 px-4 pb-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="link"
            className="w-fit px-3"
            onClick={() => onBack()}
          >
            <ChevronLeft className="-ml-1" />
            Back
          </Button>
          <p className="text-base font-semibold text-light-1">
            Withdraw with {method.metadata.name}
          </p>
        </div>
      </div>
      <div className="flex w-full flex-col gap-4">
        <span className="text-sm font-semibold text-light-2">
          Amount
          <TooltipProvider delayDuration={100}>
            <Tooltip>
              <TooltipTrigger className="cursor-pointer">
                <InfoFilled className="size-3 text-light-4" />
              </TooltipTrigger>
              <TooltipContent
                side="top"
                align="center"
                className="max-w-96 border border-light-5 bg-dark-1 p-0 shadow-lg"
              >
                <div className="flex flex-col gap-2 p-3">
                  <span className="font-semibold text-white">
                    Cross-Crypto Fee
                  </span>
                  <p className="text-sm text-light-3">
                    Depositing with one cryptocurrency and withdrawing with
                    another will incur a{" "}
                    <span className="font-medium text-white">
                      2% conversion fee
                    </span>
                    . To avoid this fee, simply withdraw using the same crypto
                    you deposited with.
                  </p>
                </div>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </span>

        <div className="flex w-full items-center gap-4">
          <Input
            variant={"tertiary"}
            value={coinAmount}
            onChange={onCoinAmountChange}
            type="number"
            className="h-12 w-full font-semibold text-white"
            placeholder="0.00"
            icon={Coin}
          />

          <div className="text-sm text-light-3">=</div>

          <Input
            variant={"tertiary"}
            value={coinAmount > 0 ? coinAmount / rate : 0}
            readOnly
            className="h-12 w-full font-semibold text-white"
            placeholder="0.00"
            icon={() => (
              <Image
                src={method.metadata.icon}
                alt={`${method.metadata.name} Icon`}
                className="size-[18px]"
                width={18}
                height={18}
              />
            )}
          />
        </div>
      </div>

      {/* Withdraw Address */}
      <div className="flex animate-fade-in flex-col gap-4">
        <span className="text-sm font-semibold text-light-2">Address</span>
        <div className="flex w-full items-center gap-4">
          <Input
            variant={"tertiary"}
            value={withdrawAddress}
            onChange={(e) => setWithdrawAddress(e.target.value)}
            placeholder={`Paste ${method?.metadata.name} address to withdraw...`}
            className="h-12 w-full"
          />
        </div>
      </div>

      <WarningBanner
        type="WITHDRAW"
        method={method}
        networkName={selectedNetwork?.name}
      />

      {/* Fee Info Banner */}
      {method?.withdrawFeeInfo?.hasFee && (
        <div className="flex w-full flex-col gap-3 overflow-hidden rounded-lg border border-dashed border-yellow-500/30 bg-yellow-500/5 p-4">
          <div className="flex items-center gap-2">
            <InfoFilled className="size-3.5 text-yellow-400" />
            <span className="text-sm font-medium text-yellow-400">
              Withdrawal Fee Notice
            </span>
          </div>
          <div className="flex flex-col gap-2 text-xs text-light-3">
            <div className="flex items-center justify-between">
              <span>Free to withdraw</span>
              <span className="flex items-center gap-1 font-semibold text-white">
                <CoinDisplayer
                  amount={method.withdrawFeeInfo.freeAmount}
                  animate
                />
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>
                Uncleared balance{" "}
                <span className="text-yellow-400">(2% fee on withdrawal)</span>
              </span>
              <span className="flex items-center gap-1 font-semibold text-yellow-400">
                <CoinDisplayer
                  amount={method.withdrawFeeInfo.unclearedAmount}
                  animate
                />
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>Wager required to clear fee</span>
              <span className="flex items-center gap-1 font-semibold text-white">
                <CoinDisplayer
                  amount={method.withdrawFeeInfo.unclearedAmount * 4}
                  animate
                />
              </span>
            </div>
            {method.withdrawFeeInfo.sameMethodRemaining > 0 && (
              <div className="mt-1 rounded-md border border-green-500/20 bg-green-500/10 p-2 text-xs text-green-400">
                Withdraw with the same crypto you deposited with to avoid the 2%
                fee on the uncleared balance.
              </div>
            )}
          </div>
        </div>
      )}

      {/* Withdraw Speed Tabs*/}
      <div className="flex w-full items-center justify-between gap-2 max-md:flex-wrap max-md:gap-6">
        <div className="flex w-full items-center md:max-w-md">
          <Tabs
            variant="dark"
            tabs={Object.values(WithdrawFeeLevelEnum)
              .reverse()
              .map((level) => ({
                name: (
                  <div className="flex size-full items-center justify-center gap-2 text-light-2">
                    {WithdrawFeeLevelLabels[level]}
                    <span className="flex items-center gap-1 text-sm text-white">
                      <CoinDisplayer
                        amount={estimatedFee?.[level] ? estimatedFee[level] : 0}
                        animate
                      />
                    </span>
                  </div>
                ),
              }))}
            containerClassName="w-full rounded-sm"
            buttonClassName="h-8 md:w-[150px]! border-none"
            tabsClassName="w-full bg-dark-4 max-md:flex-col gap-1 flex-nowrap"
            showContent={false}
            currentIndex={
              feeLevel === WithdrawFeeLevelEnum.LOW
                ? 0
                : feeLevel === WithdrawFeeLevelEnum.MEDIUM
                  ? 1
                  : 2
            }
            onTabChange={(index) => {
              setFeeLevel(
                index === 0
                  ? WithdrawFeeLevelEnum.LOW
                  : index === 1
                    ? WithdrawFeeLevelEnum.MEDIUM
                    : WithdrawFeeLevelEnum.HIGH,
              );
            }}
          />
        </div>
        <div className="flex items-center justify-end gap-6 max-md:w-full max-md:justify-between">
          <span className="flex items-center gap-1 text-base font-semibold">
            <CoinDisplayer amount={coinAmount} animate />
          </span>
          <Button
            className="h-10 p-2 px-4 font-semibold"
            onClick={() => handleWithdraw()}
            loading={makeCryptoWithdraw.isPending}
          >
            Request Withdraw
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CryptoWithdraw;
