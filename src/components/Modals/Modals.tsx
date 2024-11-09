import { UserProfile } from "@/components/Modals/UserProfile";
import { KYC } from "@/components/Modals/KYC";
import { RedeemAffiliate } from "@/components/Modals/RedeemAffiliate";
import { EnableTwoFactor } from "@/components/Modals/EnableTwoFactor";
import { VerifyTwoFactor } from "@/components/Modals/VerifyTwoFactor";
import { OpenRewardCase } from "./OpenRewardCase";
import { CaseInspector } from "./CaseInspector";
import { SelfBan } from "./SelfBan";
import { Cashier } from "./Cashier";
import { Crypto } from "./Crypto";
import { MobileCart } from "./MobileCart";
import { ShareBattle } from "./ShareBattle";
import { InfoBattle } from "./InfoBattle";
import { ManualWithdraw } from "./ManualWithdraw";
import { Info } from "./Info";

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
      <Info />
    </>
  );
};

export { Modals };
