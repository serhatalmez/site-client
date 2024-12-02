"use client";

import { FaCartArrowDown } from "react-icons/fa";

import { SkinCard } from "@/app/skinsback/components/Market/SkinCard/SkinCard";
import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import { useSkinsbackContext } from "@/contexts/SkinsbackContext/SkinsbackContext";

const Cart = () => {
  const {
    isLoading,
    cart,
    addToCart,
    removeFromCart,
    removeAllFromCart,
    makeWithdraw,
  } = useSkinsbackContext();

  return (
    <div className="sticky top-5 m-5 flex h-[90vh] w-[400px] flex-col items-center rounded-[10px] bg-dark-secondary">
      <div className="relative flex w-full items-center justify-between p-[10px]">
        <div className="flex items-center justify-between text-white/50">
          <FaCartArrowDown />
          <span className="ml-1">Cart</span>
        </div>
        <div className="flex items-center gap-1 text-center font-bold text-gold-main">
          <Icons.Coin />
          {(cart.totalPrice > 0 ? cart.totalPrice : 0).toFixed(2)}
        </div>
      </div>

      <div className="my-2 h-px w-full rounded-[4px] bg-gradient-to-r from-gray-light to-transparent"></div>

      <Button
        variant={"secondary"}
        className="mb-[10px] w-[90%]"
        onClick={removeAllFromCart}
      >
        DESELECT ALL ITEMS
      </Button>

      <div className="max-h-[80%] w-[90%] overflow-scroll">
        {cart.skins.map((skin) => (
          <div key={skin.id}>
            <SkinCard
              addToCart={addToCart}
              inCart
              skin={skin}
              removeFromCart={removeFromCart}
              key={`${skin.id}${skin.name}${skin.price}`}
            />
          </div>
        ))}
      </div>

      <Button
        className="mb-[10px] w-[90%]"
        onClick={makeWithdraw}
        loading={isLoading}
      >
        WITHDRAW SELECTED SKINS
      </Button>
    </div>
  );
};

export { Cart };
