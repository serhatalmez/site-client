"use client";

import { useSkinsbackContext } from "@/contexts/SkinsbackContext/SkinsbackContext";

import { Button } from "@/components/Button";
import { FaCartArrowDown } from "react-icons/fa";
import Image from "next/image";
import { SkinCard } from "@/app/skinsback/components/Market/SkinCard";

import "@/app/skinsback/components/Cart/Cart.scss";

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

      <div style={{ width: "90%" }}>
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
        {isLoading ? (
          <svg
            version="1.1"
            id="L9"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 100 100"
            enableBackground="new 0 0 0 0"
            style={{
              width: "20px",
              height: "20px",
            }}
          >
            <path
              fill="#1D1D30"
              stroke="#1D1D30"
              strokeWidth="10"
              d="M73,50c0-12.7-10.3-23-23-23S27,37.3,27,50 M30.9,50c0-10.5,8.5-19.1,19.1-19.1S69.1,39.5,69.1,50"
            >
              <animateTransform
                attributeName="transform"
                attributeType="XML"
                type="rotate"
                dur="1s"
                from="0 50 50"
                to="360 50 50"
                repeatCount="indefinite"
              />
            </path>
          </svg>
        ) : (
          "WITHDRAW SELECTED SKINS"
        )}
      </Button>
    </div>
  );
};

export { Cart };
