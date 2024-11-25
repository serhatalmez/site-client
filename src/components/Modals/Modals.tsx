"use client";

// import { CaseInspector } from "@/components/Modals/CaseInspector";
// import { Cashier } from "@/components/Modals/Cashier";
// import { CoinflipCreate } from "@/components/Modals/CoinflipCreate";
// import { Crypto } from "@/components/Modals/Crypto";
// import { EnableTwoFactor } from "@/components/Modals/EnableTwoFactor";
// import { InfoBattle } from "@/components/Modals/InfoBattle";
// import { KYC } from "@/components/Modals/KYC";
// import { ManualWithdraw } from "@/components/Modals/ManualWithdraw";
// import { MobileCart } from "@/components/Modals/MobileCart";
// import { OpenRewardCase } from "@/components/Modals/OpenRewardCase";
// import { RedeemAffiliate } from "@/components/Modals/RedeemAffiliate";
// import { VerifyTwoFactor } from "@/components/Modals/VerifyTwoFactor";

// import { CaseInspector } from "./CaseInspector";
// import { Cashier } from "./Cashier";
// import { Crypto } from "./Crypto";
// import { InfoBattle } from "./InfoBattle";
// import { ManualWithdraw } from "./ManualWithdraw";
// import { MobileCart } from "./MobileCart";
// import { OpenRewardCase } from "./OpenRewardCase";
import { SelfBan } from "./SelfBan";
import { ShareBattle } from "./ShareBattle";
import { Event } from "./Event";
const Modals = () => {
  return (
    <>
      <SelfBan />
      <ShareBattle />
      {/* <ManualWithdraw />
      <InfoBattle />
      <KYC />
      <RedeemAffiliate />
      <VerifyTwoFactor />
      <EnableTwoFactor />
      <OpenRewardCase />
      <Cashier />
      <Crypto />
      <MobileCart />
      <CoinflipCreate />
      <CaseInspector /> */}
      <Event />
    </>
  );
};

export { Modals };
