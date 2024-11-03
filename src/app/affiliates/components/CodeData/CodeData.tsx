import "@/app/affiliates/components/CodeData/CodeData.scss";

import React from "react";
import { useForm } from "react-hook-form";

import { generateAffiliateLink } from "@/app/affiliates/utils";
import { Button } from "@/components/Button";
import { UserArea } from "@/components/UserArea";
import { useAffiliatesContext } from "@/contexts/AffiliatesContext";
import { useAppContext } from "@/contexts/AppContext";
import type { IAffiliateChangeCodeForm } from "@/features/affiliates/types";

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
    navigator.clipboard.writeText(affilateLink);
  };

  return (
    <div className="scoped-class-pages-affiliates-codedata gradient-border">
      {/* User Profile */}
      <div className="user-profile">
        <UserArea hideName userData={me} triggerable={false} />
        <div className="badget badget-tier">
          <span>TIER {affiliate.level}</span>
        </div>
      </div>

      {/* Code Data */}
      <div className="code-data">
        <div className="input-group gradient-border">
          <p className="gradient-border">Change Your Code</p>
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
