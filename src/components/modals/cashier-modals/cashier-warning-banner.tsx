import React from "react";

import type { WalletCryptoMethodType } from "@/features/wallet/types";
import Coin from "@/icons/coin.svg";
import Warning from "@/icons/warning.svg";
interface WarningBannerProps {
  type: "DEPOSIT" | "WITHDRAW";
  method: WalletCryptoMethodType;
  networkName?: string;
}

const WarningBanner: React.FC<WarningBannerProps> = ({
  type,
  networkName,
  method,
}) => {
  return (
    <div className="flex w-full flex-col gap-3 overflow-hidden rounded-lg border border-dashed border-light-5 bg-light-5 p-4">
      <div className="flex items-center gap-2">
        <Warning className="size-3.5 text-light-4" />
        <span className="text-sm font-medium text-light-4">Warning</span>
      </div>

      <span className="text-xs font-medium text-light-4 max-md:text-xs">
        {type === "DEPOSIT"
          ? `Only transfer ${method.metadata.name} to this wallet using the ${networkName} network. Sending anything else, will result in a permanent loss.`
          : `Your wallet must support the ${networkName} network. Sending anything else, will result in a permanent loss.`}
        {type === "DEPOSIT" && (
          <span className="text-light-2">
            {" "}
            Minimum deposit amount is 10 coins (10{" "}
            <Coin className="inline-block" /> ~ $6.10)
          </span>
        )}
      </span>
    </div>
  );
};

export default WarningBanner;
