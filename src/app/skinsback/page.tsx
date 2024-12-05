"use client";

import { useShallow } from "zustand/react/shallow";

import { Cart } from "@/app/skinsback/components/cart";
import { Market } from "@/app/skinsback/components/market";
import { useAppStore } from "@/features/app/store";

const Skinsback = () => {
  const { isMobile } = useAppStore(
    useShallow((state) => ({ isMobile: state.isMobile })),
  );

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
