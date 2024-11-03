"use client";

import "@/app/skinsback/page.scss";

import { Cart } from "@/app/skinsback/components/Cart";
import { Market } from "@/app/skinsback/components/Market";
import { useAppContext } from "@/contexts/AppContext";

const Skinsback = () => {
  const { isMobile } = useAppContext();

  return (
    <div style={{ display: "flex" }}>
      <Market />
      {!isMobile && <Cart />}
    </div>
  );
};

const Wrapper = () => {
  return (
    <Skinsback />
    // <SkinsbackContextProvider>
    // </SkinsbackContextProvider>
  );
};

export default Wrapper;
