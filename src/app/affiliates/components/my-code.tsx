import { Button } from "@/components/ui/button";
import { Divider } from "@/components/ui/divider";
import { Input } from "@/components/ui/input";
import { changeAffiliateCode as changeAffiliateCodeDomain } from "@/features/affiliates/domain";
import type { IAffiliate } from "@/features/affiliates/types";
import Copy from "@/icons/copy.svg";
import { Trans } from "@lingui/react/macro";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

function MyCode({ affiliate }: { affiliate: IAffiliate }) {
  const [affiliateCode, setAffiliateCode] = useState("");
  useEffect(() => {
    setAffiliateCode(affiliate.code || "");
  }, [affiliate]);

  const handleCopy = () => {
    navigator.clipboard.writeText(
      `https://csgodiamonds.com/r/${(affiliateCode !== affiliate.code && affiliateCode) || affiliate.code}`,
    );
    toast.success(<Trans id="affiliate.copied">Copied to clipboard!</Trans>);
  };
  const changeAffiliateCode = async (code: string) => {
    const res = await changeAffiliateCodeDomain(code);

    if (res.success) {
      toast.success(
        <Trans id="affiliate.code_changed">
          Affiliate code changed to {code} successfully!
        </Trans>,
      );
      setAffiliateCode(code);
    }
  };

  return (
    <div className="flex size-full flex-col gap-4">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-light-4">
          Affiliate Code
        </span>
        <div className="flex items-center gap-1 justify-end">
          <span className="text-light-3 font-semibold text-xs">
            CSGODIAMONDS.COM/R/{affiliate.code}
          </span>
          <Copy
            className="size-3.5 text-light-3 cursor-pointer"
            onClick={handleCopy}
          />
        </div>
      </div>
      <div className="flex items-center justify-between gap-3">
        <div className="bg-dark-1 w-full rounded-lg flex items-center px-4 py-3">
          <Input
            variant={"transparent"}
            type="text"
            className={"w-full text-sm h-auto font-semibold text-light-2 p-0"}
            value={affiliateCode}
            onChange={(e) => setAffiliateCode(e.target.value)}
          />
        </div>
        <Button
          variant={"white"}
          className="h-11 text-sm px-6 font-semibold"
          onClick={() => changeAffiliateCode(affiliateCode)}
        >
          <span className="hidden md:block">
            <Trans id="affiliate.save_code">Save</Trans>
          </span>
          <span className="md:hidden">
            <Trans id="affiliate.set">Set</Trans>
          </span>
        </Button>
      </div>
    </div>
  );
}

export default MyCode;
