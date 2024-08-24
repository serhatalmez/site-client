import React from "react";
import { useForm } from "react-hook-form";
import { generateAffiliateLink } from "@/app/affiliates/utils";

import { useAppContext } from "@/contexts/AppContext";
import { useAffiliatesContext } from "@/contexts/AffiliatesContext";

import { UserArea } from "@/components/UserArea";
import { Button } from "@/components/Button";

import { IAffiliateChangeCodeForm } from "@/features/affiliates/types";
import "@/app/affiliates/components/CodeData/CodeData.scss";

function CodeData() {
  const { me } = useAppContext();
  const { affiliate, changeAffiliateCode } = useAffiliatesContext();

  const {
    register,
    handleSubmit,
    formState: { isDirty, isSubmitting },
  } = useForm<IAffiliateChangeCodeForm>({
    defaultValues: {
      code: affiliate?.code || "",
    },
  });

  const onSubmit = handleSubmit((data) => {
    changeAffiliateCode(data.code);
  });

  if (!me) return null;
  if (!affiliate) return null;

  const affilateLink = generateAffiliateLink(affiliate.code);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(affilateLink).then(() => {
      console.log("Affiliate link copied to clipboard!");
    });
  };

  return (
    <div className="scoped-class-pages-affiliates-codedata gradient-border">
      {/* User Profile */}
      <div className="user-profile">
        <UserArea hideName={true} userData={me} triggerable={false} />
        <div className="badget badget-tier">
          <span>TIER {affiliate.level}</span>
        </div>
      </div>

      {/* Code Data */}
      <div className="code-data">
        <div className="input-group gradient-border">
          <label className="gradient-border">Change Your Code</label>
          <input
            className="input-code"
            type="text"
            placeholder="Type code here..."
            {...register("code")}
          />
          <Button
            type="primary"
            disabled={!isDirty}
            loading={isSubmitting}
            onClick={onSubmit}
          >
            CHANGE CODE
          </Button>
        </div>

        <div className="input-group-flex">
          <input id="affLink" type="text" value={affilateLink} readOnly />
          <Button onClick={copyToClipboard}> COPY </Button>
        </div>
      </div>
    </div>
  );
}

export { CodeData };
