"use client";

import "@/app/skinsback/page.scss";
import { Cart } from "@/app/skinsback/components/Cart";
import { SkinsbackContextProvider } from "@/contexts/SkinsbackContext/SkinsbackContext";
import { Market } from "@/app/skinsback/components/Market";

const Skinsback = () => {
  return (
    <div style={{ display: "flex" }}>
      <Market />
      <Cart />
    </div>
  );
};

const Wrapper = () => {
  return (
    <SkinsbackContextProvider>
      <Skinsback />
    </SkinsbackContextProvider>
  );
};

export default Wrapper;
