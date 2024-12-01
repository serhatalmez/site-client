"use client";

import { Cart } from "@/app/skinsback/components/Cart";
import { Market } from "@/app/skinsback/components/Market";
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
