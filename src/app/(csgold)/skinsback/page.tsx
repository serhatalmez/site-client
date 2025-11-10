"use client";

import { Cart } from "@/app/(csgold)/skinsback/components/cart";
import { Market } from "@/app/(csgold)/skinsback/components/market";
import { useDeviceSize } from "@/features/app/hooks/useMobile";

const Skinsback = () => {
  const { isMobile } = useDeviceSize();
  return (
    <div className="main-padding flex flex-col md:flex-row">
      {isMobile && (
        <div className="mb-4 w-full">
          <Cart />
        </div>
      )}
      <Market />
      {!isMobile && <Cart />}
    </div>
  );
};

const Wrapper = () => {
  return <Skinsback />;
};

export default Wrapper;
