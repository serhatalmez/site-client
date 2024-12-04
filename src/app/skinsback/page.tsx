"use client";

import { Cart } from "@/app/skinsback/components/cart";
import { Market } from "@/app/skinsback/components/market";
import { useAppContext } from "@/contexts/AppContext";

const Skinsback = () => {
  const { isMobile } = useAppContext();

  return (
    <div className="main-padding flex">
      <Market />
      {!isMobile && <Cart />}
    </div>
  );
};

const Wrapper = () => {
  return <Skinsback />;
};

export default Wrapper;
