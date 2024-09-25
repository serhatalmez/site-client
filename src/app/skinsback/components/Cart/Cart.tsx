"use client";

import { useSkinsbackContext } from "@/contexts/SkinsbackContext/SkinsbackContext";

import { Button } from "@/components/Button";
import { FaCartArrowDown } from "react-icons/fa";
import Image from "next/image";
import { SkinCard } from "@/app/skinsback/components/Market/SkinCard";

import "@/app/skinsback/components/Cart/Cart.scss";

const Cart = () => {
  const { cart, addToCart, removeFromCart, removeAllFromCart, makeWithdraw } =
    useSkinsbackContext();

  return (
    <div className="cart-container">
      <div className="cart-header">
        <div className="cart">
          <FaCartArrowDown style={{ scale: 1.25 }} />
          <span style={{ marginLeft: "10px" }}>CART</span>
        </div>
        <div className="total-price">
          <Image
            src="/assets/img/app/chips.svg"
            alt="Chips"
            width={16}
            height={16}
            style={{ marginRight: 5 }}
          />
          {(cart.totalPrice > 0 ? cart.totalPrice : 0).toFixed(2)}
        </div>
      </div>

      <div className="separator"></div>

      <Button className="cart-button" onClick={removeAllFromCart}>
        DESELECT ALL ITEMS
      </Button>

      <div style={{ width: "90%", minHeight: "65vh" }}>
        {cart.skins.map((skin) => (
          <div key={skin.id}>
            <SkinCard
              addToCart={addToCart}
              inCart={true}
              skin={skin}
              removeFromCart={removeFromCart}
              key={`${skin.id}${skin.name}${skin.price}`}
            />
          </div>
        ))}
      </div>

      <Button className="cart-button" type="primary" onClick={makeWithdraw}>
        WITHDRAW SELECTED ITEMS
      </Button>
    </div>
  );
};

export { Cart };
