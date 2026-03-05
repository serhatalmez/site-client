import { useQuery } from "@tanstack/react-query";
import { ChevronLeft, Loader2 } from "lucide-react";
import Image from "next/image";
import React, { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NetworkColorClasses } from "@/features/wallet/constants";
import { getCryptoAddressForMethod } from "@/features/wallet/domain";
import type { WalletCryptoMethodType } from "@/features/wallet/types";
import Copy from "@/icons/copy.svg";
import { cn } from "@/lib/utils";

import DashedWarningBox from "@/components/ui/dashed-warning-box";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../ui/select";
import WarningBanner from "./cashier-warning-banner";

interface CryptoDepositProps {
  method: WalletCryptoMethodType;
  onBack: () => void;
}

const CryptoDeposit: React.FC<CryptoDepositProps> = ({ method, onBack }) => {
  const [selectedNetworkId, setSelectedNetworkId] = useState<string>(
    method.networks[0].id,
  );

  const selectedNetwork = useMemo(() => {
    return (
      method.networks.find((network) => network.id === selectedNetworkId) ||
      method.networks[0]
    );
  }, [method, selectedNetworkId]);

  const cryptoAddressQuery = useQuery({
    queryKey: ["GET_CRYPTO_ADDRESS", selectedNetwork.key],
    queryFn: () => {
      if (!method.key) return null;
      return getCryptoAddressForMethod({
        key: selectedNetwork.key,
      });
    },
    enabled: !!method.key,
  });

  const cryptoAddress = useMemo(() => {
    if (cryptoAddressQuery.data) {
      return cryptoAddressQuery.data.data;
    }
    return null;
  }, [cryptoAddressQuery.data]);

  return (
    <div className="flex h-auto animate-slide-in-right flex-col justify-between gap-4 bg-dark-2 p-4 max-md:order-1 max-md:-mt-4 max-md:pb-8 md:w-96">
      <div className="flex md:hidden">
        <Button variant="link" size="sm" onClick={onBack}>
          <ChevronLeft />
          Back
        </Button>
      </div>

      <div className="flex aspect-square items-center justify-center rounded-3xl border border-dark-1 bg-dark-3 p-6">
        <div className="flex aspect-square size-[192px] items-center justify-center max-md:size-32">
          {cryptoAddressQuery.isLoading ? (
            <Loader2 className="size-12 animate-spin text-primary" />
          ) : (
            <Image
              src={cryptoAddress?.qrCode || ""}
              alt="QR Code"
              className="rounded-lg"
              width={192}
              height={192}
            />
          )}
        </div>
      </div>

      <div className="flex items-center justify-between text-sm font-semibold">
        <div className="flex items-center gap-2">
          <Image
            src={method.metadata.icon}
            alt={`${method.metadata.name} Icon`}
            className="size-[18px]"
            width={20}
            height={20}
          />
          <span className="font-semibold text-white">
            {method.metadata.name}
          </span>
        </div>

        {method.networks.length > 1 && (
          <Select
            value={selectedNetworkId}
            onValueChange={setSelectedNetworkId}
          >
            <SelectTrigger
              className={cn(
                "flex items-center gap-2 rounded-full h-7 w-max px-3 py-1 text-xs",
                NetworkColorClasses[selectedNetwork.name],
              )}
              size="sm"
            >
              <SelectValue className="">
                <div className="flex items-center gap-2">
                  <Image
                    src={selectedNetwork?.icon}
                    alt={`${selectedNetwork?.name} Icon`}
                    className="size-[18px] rounded-full"
                    width={18}
                    height={18}
                  />
                  <span className="font-semibold capitalize">
                    {selectedNetwork?.name}
                  </span>
                </div>
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {method.networks.map((network) => (
                <SelectItem
                  key={network.id}
                  value={network.id}
                  className={cn(
                    "flex w-full",
                    NetworkColorClasses[network.name],
                  )}
                >
                  <div className="flex items-center gap-2">
                    <Image
                      src={network.icon}
                      alt={`${network.name} Icon`}
                      className="rounded-full"
                      width={20}
                      height={20}
                    />
                    <span className="text-xs font-medium capitalize">
                      {network.name}
                    </span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium text-light-3">Address</span>
        <div className="flex items-center rounded-sm bg-dark-4">
          <Input
            value={
              cryptoAddressQuery.isLoading
                ? "Loading..."
                : cryptoAddress?.address
            }
            readOnly
            className="h-full! w-full truncate font-semibold text-light-3 placeholder:text-light-3"
          />
          <Button
            size="icon"
            variant="ghost"
            className="mr-0.5 px-4"
            onClick={() =>
              navigator.clipboard.writeText(cryptoAddress?.address || "")
            }
          >
            <Copy />
          </Button>
        </div>
      </div>
      <WarningBanner
        type="DEPOSIT"
        method={method}
        networkName={selectedNetwork?.name}
      />
    </div>
  );
};

export default CryptoDeposit;
