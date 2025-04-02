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
      `csgold.bet/r/${(affiliateCode !== affiliate.code && affiliateCode) || affiliate.code}`,
    );
    toast.success("Copied to clipboard!");
  };
  const changeAffiliateCode = async (code: string) => {
    const res = await changeAffiliateCodeDomain(code);

    if (res.success) {
      toast.success(`Affiliate code changed to ${code} successfully!`);
      setAffiliateCode(code);
    }
  };

  return (
    <div className="flex size-full flex-col justify-between gap-6">
      <div className="flex items-center justify-between gap-3">
        <div className="flex h-10 w-full items-center gap-4 rounded bg-dark-main p-4">
          <div className="hidden text-xs text-affiliates-tc md:block md:text-sm">
            Your code
          </div>
          <div className="text-xs text-affiliates-tc md:hidden">Code</div>
          <Divider size="one-md" />
          <Input
            type="text"
            className={
              "ml-[-11px] w-28 max-w-28 text-xs font-semibold text-white md:text-sm"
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
          <span className="hidden md:block">Set Code</span>
          <span className="md:hidden">Set</span>
        </Button>
      </div>
      <div className="flex items-center justify-between gap-3">
        <div className="flex size-full h-10 items-center gap-4 rounded bg-dark-main p-4">
          <div className="text-xs text-affiliates-tc md:text-sm">
            https://<span className="text-white">csgold.gg/r/</span>
            <span className="text-gold-main">{affiliate.code}</span>
          </div>
        </div>
        <Button
          className="h-full !w-[100px] min-w-[100px] px-4"
          onClick={handleCopy}
        >
          <div className="flex items-center gap-2">
            <span>Copy</span>
            <Copy className="hidden size-3.5 text-black md:block" />
          </div>
        </Button>
      </div>
    </div>
  );
}

export default MyCode;
