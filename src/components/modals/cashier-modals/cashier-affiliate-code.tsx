import { useMutation } from "@tanstack/react-query";
import { useState } from "react";

import { affiliateUse } from "@/features/affiliates/domain";

import { Button } from "../../ui/button";
import { Input } from "../../ui/input";

const AffiliateCode = () => {
  const [code, setCode] = useState<string>("");

  const RedeemCodeMutation = useMutation({
    mutationFn: affiliateUse,
  });

  return (
    <div className="flex w-full animate-fade-in flex-col gap-2">
      <span className="text-sm font-medium text-light-3">Referral Code</span>
      <div className="flex size-full items-center gap-3">
        <Input
          type="text"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Enter referral code"
          inputSize={"lg"}
        />

        <Button
          variant="secondary"
          size={"lg"}
          onClick={() => RedeemCodeMutation.mutate(code)}
        >
          Claim
        </Button>
      </div>
      <p className="text-sm text-light-3">
        Don&apos;t have a code? Use code
        <span className="font-bold text-yellow-2"> CSGOLD </span>
      </p>
    </div>
  );
};

export default AffiliateCode;
