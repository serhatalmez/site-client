import { UserProfile } from "@/components/Modals/UserProfile";
import { KYC } from "@/components/Modals/KYC";
import { RedeemAffiliate } from "@/components/Modals/RedeemAffiliate";
import { EnableTwoFactor } from "@/components/Modals/EnableTwoFactor";
import { VerifyTwoFactor } from "@/components/Modals/VerifyTwoFactor";
import { OpenRewardCase } from "./OpenRewardCase";
import { SelfBan } from "./SelfBan/SelfBan";
import { CaseInspector } from "./CaseInspector/CaseInspector";

import { Cashier } from "./Cashier";
import { Crypto } from "./Crypto";
import { MobileCart } from "./MobileCart";
const Modals = () => {
  return (
    <>
      <SelfBan />
      <UserProfile />
      <KYC />
      <RedeemAffiliate />
      <VerifyTwoFactor />
      <EnableTwoFactor />
      <OpenRewardCase />
      <Cashier />
      <Crypto />
      <MobileCart />
      <CaseInspector />
    </>
  );
};

export { Modals };
