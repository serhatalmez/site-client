import { Trans } from "@lingui/react/macro";
import { Copy } from "lucide-react";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

import { Button } from "@/components/ui/button";
import { Divider } from "@/components/ui/divider";
import { Input } from "@/components/ui/input";
import { changeAffiliateCode as changeAffiliateCodeDomain } from "@/features/affiliates/domain";
import type { IAffiliate } from "@/features/affiliates/types";

function MyCode({ affiliate }: { affiliate: IAffiliate }) {
  const [affiliateCode, setAffiliateCode] = useState("");
  useEffect(() => {
    setAffiliateCode(affiliate.code || "");
  }, [affiliate]);

  const handleCopy = () => {
    navigator.clipboard.writeText(
      `https://csgold.gg/r/${(affiliateCode !== affiliate.code && affiliateCode) || affiliate.code}`,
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
    <div className="flex size-full flex-col justify-between gap-6">
      <div className="flex items-center justify-between gap-3">
        <div className="flex h-10 w-full items-center gap-4 rounded bg-dark-4 p-4">
          <div className="text-xs text-light-3">
            <Trans id="affiliate.code">Code</Trans>
          </div>
          <Divider size="one-md" />
          <Input
            type="text"
            className={
              "ml-[-11px] w-full text-xs font-semibold text-white md:text-sm"
            }
            value={affiliateCode}
            onChange={(e) => setAffiliateCode(e.target.value)}
          />
        </div>
        <Button
          variant={"secondary"}
          className="h-full !w-[100px] min-w-[100px] px-4"
          onClick={() => changeAffiliateCode(affiliateCode)}
        >
          <span className="hidden md:block">
            <Trans id="affiliate.set_code">Set Code</Trans>
          </span>
          <span className="md:hidden">
            <Trans id="affiliate.set">Set</Trans>
          </span>
        </Button>
      </div>
      <div className="flex items-center justify-between gap-3">
        <div className="flex size-full h-10 items-center gap-4 rounded bg-dark-4 p-4">
          <div className="text-xs text-light-3 md:text-sm">
            https://<span className="text-white">csgold.gg/r/</span>
            <span className="text-yellow-2">{affiliate.code}</span>
          </div>
        </div>
        <Button
          className="h-full !w-[100px] min-w-[100px] px-4"
          onClick={handleCopy}
        >
          <div className="flex items-center gap-2">
            <span>
              <Trans id="affiliate.copy">Copy</Trans>
            </span>
            <Copy className="hidden size-3.5 text-black md:block" />
          </div>
        </Button>
      </div>
    </div>
  );
}

export default MyCode;
