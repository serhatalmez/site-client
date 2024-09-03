import { UserProfile } from "@/components/Modals/UserProfile";
import { KYC } from "@/components/Modals/KYC";
import {CaseSelector} from "@/components/Modals/CaseSelector";

const Modals = () => {
  return (
    <>
      <CaseSelector />
      <UserProfile />
      <KYC />
    </>
  );
};

export { Modals };
