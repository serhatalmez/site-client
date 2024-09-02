import { UserProfile } from "@/components/Modals/UserProfile";
import { KYC } from "@/components/Modals/KYC";
import { CaseSelector } from "@/app/battles/create/components/CaseSelector";
import { RedeemAffiliate } from "@/components/Modals/RedeemAffiliate";

const Modals = () => {
  return (
    <>
      <CaseSelector />
      <UserProfile />
      <KYC />
      <RedeemAffiliate />
    </>
  );
};

export { Modals };
