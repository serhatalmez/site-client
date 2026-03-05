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
        <div className="flex items-center justify-end gap-1">
          <span className="text-xs font-semibold text-light-3">
            CSGODIAMONDS.COM/R/{affiliate.code}
          </span>
          <Copy
            className="size-3.5 cursor-pointer text-light-3"
            onClick={handleCopy}
          />
        </div>
      </div>
      <div className="flex items-center justify-between gap-3">
        <div className="flex w-full items-center rounded-lg bg-dark-1 px-4 py-3">
          <Input
            variant={"transparent"}
            type="text"
            className={"h-auto w-full p-0 text-sm font-semibold text-light-2"}
            value={affiliateCode}
            onChange={(e) => setAffiliateCode(e.target.value)}
          />
        </div>
        <Button
          variant={"white"}
          className="h-11 px-6 text-sm font-semibold"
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
      {/* <div className="flex items-center justify-between gap-3">
        <div className="flex h-10 w-full items-center gap-4 rounded-sm bg-dark-4 p-4">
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
          className="h-full w-[100px]! min-w-[100px] px-4"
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
        <div className="flex size-full h-10 items-center gap-4 rounded-sm bg-dark-4 p-4">
          <div className="text-xs text-light-3 md:text-sm">
            https://<span className="text-white">csgold.gg/r/</span>
            <span className="text-primary">{affiliate.code}</span>
          </div>
        </div>
        <Button
          className="h-full w-[100px]! min-w-[100px] px-4"
          onClick={handleCopy}
        >
          <div className="flex items-center gap-2">
            <span>
              <Trans id="affiliate.copy">Copy</Trans>
            </span>
            <Copy className="hidden size-3.5 text-black md:block" />
          </div>
        </Button>
      </div> */}
    </div>
  );
}

export default MyCode;
