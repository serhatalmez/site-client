import { useDeviceSize } from "@/features/app/hooks/useMobile";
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

interface CashierDepositProps {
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
const CashierDeposit = ({
  data: {
    methods,
    handleProvider,
    currentMethodId,
    currentMethod,
    cryptoMethods,
  },
}: CashierDepositProps) => {
  const { isMobile } = useDeviceSize();
  if (currentMethod && currentMethod.category !== "CRYPTO") return null;
  if (isMobile && currentMethod && currentMethod.category === "CRYPTO")
    return null;
  return (
    <div className="relative flex size-full flex-col gap-6 transition-all duration-300 ease-in-out">
      <div className="flex animate-fade-in flex-col gap-4">
        <PaymentCategory
          title="Crypto"
          cashierType={"DEPOSIT"}
          method={cryptoMethods}
          onSelect={(method) => handleProvider.crypto(method)}
          currentMethodId={currentMethodId}
        />

        {methods?.FIAT && (
          <PaymentCategory
            title="Cash"
            cashierType={"DEPOSIT"}
            method={methods.FIAT}
            onSelect={(method) => handleProvider.fiat(method)}
            currentMethodId={currentMethodId}
          />
        )}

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
                  disabled={method.disabledCashierMethods.includes("DEPOSIT")}
                  onClick={() => handleProvider.skins(method)}
                />
              ))}
          </div>
        </div>

        <div className="flex animate-fade-in flex-col gap-4">
          <AffiliateCode />
        </div>
      </div>
    </div>
  );
};

export default CashierDeposit;
