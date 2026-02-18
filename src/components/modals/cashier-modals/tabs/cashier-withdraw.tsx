import {
  CryptoTransactionMetadataInterface,
  FeaturedAndNormalMethodInterface,
  MethodType,
  WalletCryptoMethodType,
  WalletMethodsType,
} from "@/features/wallet/types";
import { useMemo } from "react";
import AffiliateCode from "../cashier-affiliate-code";
import PaymentCategory from "../cashier-payment-category";
import ProviderCard from "../cashier-provider-card";

interface CashierWithdrawProps {
  data: {
    cryptoMethods: FeaturedAndNormalMethodInterface;
    methods: WalletMethodsType | null;
    handleProvider: {
      crypto: (method: MethodType) => void;
      fiat: (method: MethodType) => void;
      skins: (method: MethodType) => void;
    };
    currentMethodId: string | undefined;
    currentMethod: MethodType | undefined;
  };
}
const CashierWithdraw = ({
  data: {
    methods,
    handleProvider,
    currentMethodId,
    currentMethod,
    cryptoMethods,
  },
}: CashierWithdrawProps) => {
  return (
    <div className="relative flex size-full flex-col gap-6 transition-all duration-300 ease-in-out">
      {!(currentMethod?.category === "CRYPTO") && (
        <div className="flex animate-fade-in flex-col gap-4">
          <PaymentCategory
            title="Crypto"
            cashierType={"WITHDRAW"}
            method={cryptoMethods}
            onSelect={(method) => handleProvider.crypto(method)}
            currentMethodId={currentMethodId}
          />

          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between text-xs font-semibold text-light-4">
              <span>Skins</span>
            </div>
            <div className="grid grid-cols-3 gap-2 max-md:grid-cols-1">
              {methods &&
                [
                  ...methods.SKINS.featured.flatMap((group) => group.methods),
                  ...methods.SKINS.normal,
                ].map((method) => (
                  <ProviderCard
                    key={method.id}
                    logo={method.metadata?.icon}
                    name={method.metadata?.name}
                    providers={[method.provider]}
                    disabled={method.disabledCashierMethods.includes(
                      "WITHDRAW",
                    )}
                    onClick={() => handleProvider.skins(method)}
                  />
                ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CashierWithdraw;
