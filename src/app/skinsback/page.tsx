"use client";

import { Cart } from "@/app/skinsback/components/cart";
import { Market } from "@/app/skinsback/components/market";
import { useDeviceSize } from "@/features/app/hooks/useMobile";

const Skinsback = () => {
  const { isTablet } = useDeviceSize();
  return (
    <div className="main-padding flex">
      <Market />
      {!isTablet && <Cart />}
    </div>
  );
};

const Wrapper = () => {
  return <Skinsback />;
};

export default Wrapper;
