import { UserProfile } from "@/components/Modals/UserProfile";
import { KYC } from "@/components/Modals/KYC";
import { CaseSelector } from "@/app/battles/create/components/CaseSelector";
import { UseAffiliate } from "@/components/Modals/UseAffiliate";

const Modals = () => {
  return (
    <>
      <CaseSelector />
      <UserProfile />
      <KYC />
      <UseAffiliate />
    </>
  );
};

export { Modals };
