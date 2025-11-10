"use client";

import { Trans } from "@lingui/react/macro";
import { useEffect, useState } from "react";
import { FaCartArrowDown, FaChevronDown, FaChevronUp } from "react-icons/fa";

import { SkinCard } from "@/app/(csgold)/skinsback/components/skin-card";
import { SkinCardSkeleton } from "@/app/(csgold)/skinsback/components/skin-card-skeleton";
import { Button } from "@/components/ui/button";
import { useSkinsbackContext } from "@/contexts/SkinsbackContext/SkinsbackContext";
import { useDeviceSize } from "@/features/app/hooks/useMobile";
import Coin from "@/icons/coin.svg";

const Cart = () => {
  const { isMobile } = useDeviceSize();
  const [isCollapsed, setIsCollapsed] = useState(true);

  const {
    isLoading,
    cart,
    addToCart,
    removeFromCart,
    removeAllFromCart,
    makeWithdraw,
  } = useSkinsbackContext();

  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };

  useEffect(() => {
    if (cart?.skins?.length > 0) {
      setIsCollapsed(false);
    } else if (cart?.skins?.length === 0) {
      setIsCollapsed(true);
    }
  }, [cart.skins]);

  return (
    <div
      className={`sticky ${isMobile ? "inset-x-0 bottom-0 m-0 w-full transition-all duration-300" : "top-5 m-5 w-[400px]"} 
      flex flex-col items-center rounded-[10px] bg-dark-2`}
      style={{ height: isMobile ? (isCollapsed ? "60px" : "40vh") : "90vh" }}
    >
      <div
        className="relative flex w-full cursor-pointer items-center justify-between p-[10px]"
        onClick={isMobile ? toggleCollapse : undefined}
      >
        <div className="flex items-center justify-between text-white/50">
          <FaCartArrowDown />
          <span className="ml-1">
            {" "}
            <Trans id="cart.title">Cart</Trans>
          </span>
        </div>
        <div className="flex items-center gap-1 text-center font-bold text-yellow-2">
          <Coin />
          {(cart.totalPrice > 0 ? cart.totalPrice : 0).toFixed(2)}
          {isMobile && (
            <span className="ml-2">
              {isCollapsed ? <FaChevronUp /> : <FaChevronDown />}
            </span>
          )}
        </div>
      </div>

      {(!isMobile || !isCollapsed) && (
        <>
          <div className="my-2 h-px w-full rounded-[4px] bg-gradient-to-r from-dark-1 to-transparent"></div>

          <Button
            variant={"secondary"}
            className="mb-[10px] w-[90%]"
            onClick={removeAllFromCart}
          >
            <Trans id="cart.clear">Clear Cart</Trans>
          </Button>

          <div className="scrollbar-thin scrollbar-track-transparent scrollbar-thumb-gray-600 max-h-[80%] w-[90%] overflow-y-auto">
            {isLoading && cart.skins.length === 0 ? (
              <SkinCardSkeleton count={3} inCart={true} layout="list" />
            ) : (
              cart.skins.map((skin) => (
                <div key={skin.id} className="mb-2">
                  <SkinCard
                    addToCart={addToCart}
                    inCart
                    skin={skin}
                    removeFromCart={removeFromCart}
                    key={`${skin.id}${skin.name}${skin.price}`}
                  />
                </div>
              ))
            )}
          </div>

          <Button
            className="mb-[10px] w-[90%]" // Debug border
            onClick={makeWithdraw}
          >
            <Trans id="cart.withdraw">Withdraw Skins</Trans>
          </Button>
        </>
      )}
    </div>
  );
};

export { Cart };
