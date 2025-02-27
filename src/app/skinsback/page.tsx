"use client";

import { useShallow } from "zustand/react/shallow";

import { Cart } from "@/app/skinsback/components/cart";
import { Market } from "@/app/skinsback/components/market";
import { useAppStore } from "@/features/app/store";

const Skinsback = () => {
  const { isTablet } = useAppStore(
    useShallow((state) => ({ isTablet: state.isTablet })),
  );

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
