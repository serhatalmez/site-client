"use client";

import { CaseInspector } from "@/components/Modals/CaseInspector";
import { Cashier } from "@/components/Modals/Cashier";
import { CoinflipCreate } from "@/components/Modals/CoinflipCreate";
import { Crypto } from "@/components/Modals/Crypto";
import { EnableTwoFactor } from "@/components/Modals/EnableTwoFactor";
import { InfoBattle } from "@/components/Modals/InfoBattle";
import { KYC } from "@/components/Modals/KYC";
import { ManualWithdraw } from "@/components/Modals/ManualWithdraw";
import { MobileCart } from "@/components/Modals/MobileCart";
import { OpenRewardCase } from "@/components/Modals/OpenRewardCase";
import { RedeemAffiliate } from "@/components/Modals/RedeemAffiliate";
import { SelfBan } from "@/components/Modals/SelfBan";
import { ShareBattle } from "@/components/Modals/ShareBattle";
import { UserProfile } from "@/components/Modals/UserProfile";
import { VerifyTwoFactor } from "@/components/Modals/VerifyTwoFactor";

const Modals = () => {
  return (
    <>
      <SelfBan />
      <ShareBattle />
      <ManualWithdraw />
      <InfoBattle />
      <UserProfile />
      <KYC />
      <RedeemAffiliate />
      <VerifyTwoFactor />
      <EnableTwoFactor />
      <OpenRewardCase />
      <Cashier />
      <Crypto />
      <MobileCart />
      <CoinflipCreate />
      <CaseInspector />
    </>
  );
};

export { Modals };
