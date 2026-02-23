import { TierList } from "@/app/affiliates/components/tiers";
import { AccordionItem } from "@/components/accordion";
import { Button } from "@/components/ui/button";
import { questions } from "@/features/affiliates/constants";
import Code from "@/icons/code.svg";
import Link from "@/icons/link.svg";
import Tip from "@/icons/tip-rain.svg";
import { Trans } from "@lingui/react/macro";
import Image from "next/image";
import AffiliateFAQ from "./affiliate-faq";
import TierCard from "./tier-card";

function SignedoutWelcome() {
  return (
    <div className="flex size-full justify-center">
      <div className="relative flex w-full flex-col gap-5">
        <div className="relative flex w-full flex-col gap-6 rounded-xl border border-white/10 bg-dark-4 p-6">
          <div className="absolute right-0 top-0 h-full w-[500px] max-md:w-full max-md:opacity-20">
            <Image
              src={"/assets/affiliates/promocontainer.webp"}
              alt="Affiliate Promo"
              fill
              className="object-cover"
            />
          </div>
          <div className="z-[51] text-xl font-bold text-white">
            <Trans id="affiliates.logged_out.title.1">
              Invite your friends and earn up to 30% on referrals!
            </Trans>
          </div>
          <div className="z-[51] text-xs font-medium text-light-4">
            <Trans id="affiliates.logged_out.description.1">
              Gift your friends a 5% bonus on their first cash deposits and earn
              with CSGODIAMONDS&apos;s Affiliate Program!
            </Trans>
          </div>
          <Button className="w-full px-4 font-semibold md:w-fit">
            <Trans id="affiliates.logged_out.tittle.2">Get Started</Trans>
          </Button>
        </div>
        <div className="flex w-full flex-col gap-4">
          <div className="text-xs font-semibold text-light-4">
            <Trans id="affiliates.logged_out.how_it_works">How It Works</Trans>
          </div>
          <div className="flex w-full gap-3 max-md:flex-col">
            <div className="flex w-full flex-col overflow-hidden rounded-xl">
              <div className="flex w-full bg-[#002C1D] px-4 py-3 text-xs text-green-5">
                <Trans id="affiliates.logged_out.step_1">Step 1</Trans>
              </div>
              <div className="flex flex-col gap-4 bg-dark-1 p-4">
                <div className="flex items-center gap-2.5">
                  <Code className="!size-4 text-light-3" />
                  <p className="text-lg font-bold text-light-1">Create Code</p>
                </div>
                <p className="text-sm font-semibold text-light-3">
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry. Lorem Ipsum has been the industry's
                  standard dummy text ever since the 1500s.
                </p>
              </div>
            </div>
            <div className="flex w-full flex-col overflow-hidden rounded-xl">
              <div className="flex w-full bg-[#002C1D] px-4 py-3 text-xs text-green-5">
                <Trans id="affiliates.logged_out.step_2">Step 2</Trans>
              </div>
              <div className="flex flex-col gap-4 bg-dark-1 p-4">
                <div className="flex items-center gap-2.5">
                  <Link className="!size-4 text-light-3" />
                  <p className="text-lg font-bold text-light-1">
                    Share with Friends
                  </p>
                </div>
                <p className="text-sm font-semibold text-light-3">
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry. Lorem Ipsum has been the industry's
                  standard dummy text ever since the 1500s.
                </p>
              </div>
            </div>
            <div className="flex w-full flex-col overflow-hidden rounded-xl">
              <div className="flex w-full bg-[#002C1D] px-4 py-3 text-xs text-green-5">
                <Trans id="affiliates.logged_out.step_3">Step 3</Trans>
              </div>
              <div className="flex flex-col gap-4 bg-dark-1 p-4">
                <div className="flex items-center gap-2.5">
                  <Tip className="!size-4 text-light-3" />
                  <p className="text-lg font-bold text-light-1">
                    Earn Commission
                  </p>
                </div>
                <p className="text-sm font-semibold text-light-3">
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry. Lorem Ipsum has been the industry's
                  standard dummy text ever since the 1500s.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex w-full flex-col gap-4">
          <div className="text-xs font-semibold text-light-4">
            <Trans id="affiliates.logged_out.tiers">Tiers</Trans>
          </div>
          <div className="grid grid-cols-3 gap-5 max-md:grid-cols-1">
            {TierList.map((tier, i) => (
              <TierCard key={i} tier={tier} locked={false} />
            ))}
          </div>
        </div>
        <AffiliateFAQ />
      </div>
    </div>
  );
}

export default SignedoutWelcome;
