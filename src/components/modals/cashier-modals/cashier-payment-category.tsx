import {
  FeaturedAndNormalMethodInterface,
  MethodType,
} from "@/features/wallet/types";
import Minus from "@/icons/minus.svg";
import Plus from "@/icons/plus.svg";
import { useState } from "react";
import ProviderCard from "./cashier-provider-card";
interface IPaymentCategoryProps {
  title: string;
  cashierType: "DEPOSIT" | "WITHDRAW";

  method: FeaturedAndNormalMethodInterface;

  onSelect: (method: MethodType) => void;

  currentMethodId?: string;
}

const PaymentCategory = ({
  title,
  cashierType,
  method: { featured, normal },
  onSelect,
  currentMethodId,
}: IPaymentCategoryProps) => {
  const [showAll, setShowAll] = useState(false);
  const hasFeatured = featured && featured.length > 0;

  const getProviderString = (
    group: FeaturedAndNormalMethodInterface["featured"][0],
  ) => {
    if (!group.methods) return "";
    return group.methods.map((m) => m.provider || m.metadata?.name).join(", ");
  };

  return (
    <div className="flex flex-col gap-4 animate-fade-in">
      <span className="text-xs font-semibold text-light-4">{title}</span>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {hasFeatured ? (
          <>
            {featured.map((group) => (
              <ProviderCard
                key={group.group.id || group.group.name}
                logo={group.group.image}
                name={group.group.name}
                showProvider={true}
                providers={group.methods.map(
                  (m) => m.provider || m.metadata?.name,
                )}
                onClick={() => {
                  if (group.methods.length === 1) {
                    onSelect(group.methods[0]);
                  } else {
                    group.methods.forEach((method) => onSelect(method)); // Example: select all methods in the group
                  }
                }}
              />
            ))}

            <div
              onClick={() => setShowAll(!showAll)}
              className="group flex h-14 w-full cursor-pointer items-center gap-2 rounded-lg px-4 bg-light-5 transition-colors hover:bg-light-4/10"
            >
              <div className="flex size-8 items-center justify-center rounded-lg bg-light-1 text-light-5">
                {showAll ? (
                  <Minus className="size-4" />
                ) : (
                  <Plus className="size-4" />
                )}
              </div>
              <span className="text-sm font-semibold text-light-1">
                {showAll ? "Show Less" : "Show More"}
              </span>
            </div>

            {showAll &&
              normal.map((method) => (
                <ProviderCard
                  key={method.id}
                  logo={method.metadata?.icon}
                  name={method.metadata?.name}
                  providers={[method.provider]}
                  showProvider={true}
                  active={currentMethodId === method.id}
                  disabled={method.disabledCashierMethods?.includes(
                    cashierType,
                  )}
                  onClick={() => onSelect(method)}
                />
              ))}
          </>
        ) : (
          normal.map((method) => (
            <ProviderCard
              key={method.id}
              logo={method.metadata?.icon}
              name={method.metadata?.name}
              providers={[method.provider]}
              showProvider={true}
              active={currentMethodId === method.id}
              disabled={method.disabledCashierMethods?.includes(cashierType)}
              onClick={() => onSelect(method)}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default PaymentCategory;
