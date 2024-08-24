import { UserProfile } from "@/components/Modals/UserProfile";
import { KYC } from "@/components/Modals/KYC";
import { UseAffiliate } from "@/components/Modals/UseAffiliate";

const Modals = () => {
  return (
    <>
      <UserProfile />
      <KYC />
      <UseAffiliate />
    </>
  );
};

export { Modals };
