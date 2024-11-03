import { EnableTwoFactor } from "@/components/Modals/EnableTwoFactor";
import { KYC } from "@/components/Modals/KYC";
import { RedeemAffiliate } from "@/components/Modals/RedeemAffiliate";
import { UserProfile } from "@/components/Modals/UserProfile";
import { VerifyTwoFactor } from "@/components/Modals/VerifyTwoFactor";

import { CaseInspector } from "./CaseInspector";
import { Cashier } from "./Cashier";
import { Crypto } from "./Crypto";
import { InfoBattle } from "./InfoBattle";
import { ManualWithdraw } from "./ManualWithdraw";
import { MobileCart } from "./MobileCart";
import { OpenRewardCase } from "./OpenRewardCase";
import { SelfBan } from "./SelfBan";
import { ShareBattle } from "./ShareBattle";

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
      <CaseInspector />
    </>
  );
};

export { Modals };
