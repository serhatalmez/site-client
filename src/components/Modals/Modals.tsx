import { UserProfile } from "@/components/Modals/UserProfile";
import { KYC } from "@/components/Modals/KYC";
import { CaseSelector } from "@/app/battles/create/components/CaseSelector";
import { RedeemAffiliate } from "@/components/Modals/RedeemAffiliate";
import { EnableTwoFactor } from "@/components/Modals/EnableTwoFactor";
import { VerifyTwoFactor } from "@/components/Modals/VerifyTwoFactor";
import { OpenRewardCase } from "./OpenRewardCase";
import { SelfBan } from "./SelfBan/SelfBan";

import { Cashier } from "./Cashier";
import { Crypto } from "./Crypto";
const Modals = () => {
  return (
    <>
      <SelfBan />
      <CaseSelector />
      <UserProfile />
      <KYC />
      <RedeemAffiliate />
      <VerifyTwoFactor />
      <EnableTwoFactor />
      <OpenRewardCase />
      <Cashier />
      <Crypto />
    </>
  );
};

export { Modals };
