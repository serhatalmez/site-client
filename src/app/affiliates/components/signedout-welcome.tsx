import { TierList } from "@/app/affiliates/components/tiers";
import { AccordionItem } from "@/components/accordion";
import { Button } from "@/components/ui/button";
import { questions } from "@/features/affiliates/constants";
import Code from "@/icons/code.svg";
import Link from "@/icons/link.svg";
import Tip from "@/icons/tip-rain.svg";
import { Trans } from "@lingui/react/macro";
import Image from "next/image";
import TierCard from "./tier-card";

function SignedoutWelcome() {
  return (
    <div className="flex size-full justify-center">
      <div className="flex w-full flex-col gap-5 relative">
        <div className="relative flex w-full flex-col gap-6 rounded-xl border border-white/10 bg-dark-4 p-6">
          <div className="absolute right-0 h-full w-[500px] top-0">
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
          <div className="z-[51] font-medium text-xs text-light-4">
            <Trans id="affiliates.logged_out.description.1">
              Gift your friends a 5% bonus on all their cash deposits and earn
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
          <div className="flex gap-3 w-full">
            <div className="flex flex-col overflow-hidden rounded-xl w-full">
              <div className="flex bg-[#2C1100] border-b border-white/10 text-[#FF7700] w-full text-xs px-4 py-3">
                <Trans id="affiliates.logged_out.step_1">Step 1</Trans>
              </div>
              <div className="flex flex-col gap-6 p-6 bg-dark-1">
                <div className="flex gap-2.5 items-center">
                  <Code className="!size-4 text-light-3" />
                  <p className="text-lg text-light-1 font-bold">Create Code</p>
                </div>
                <p className="text-light-3 font-semibold text-sm">
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry. Lorem Ipsum has been the industry's
                  standard dummy text ever since the 1500s.
                </p>
              </div>
            </div>
            <div className="flex flex-col overflow-hidden rounded-xl w-full">
              <div className="flex bg-[#001D2C] border-b border-white/10 text-[#00AAFF] w-full text-xs px-4 py-3">
                <Trans id="affiliates.logged_out.step_2">Step 2</Trans>
              </div>
              <div className="flex flex-col gap-6 p-6 bg-dark-1">
                <div className="flex gap-2.5 items-center">
                  <Link className="!size-4 text-light-3" />
                  <p className="text-lg text-light-1 font-bold">
                    Share with Friends
                  </p>
                </div>
                <p className="text-light-3 font-semibold text-sm">
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry. Lorem Ipsum has been the industry's
                  standard dummy text ever since the 1500s.
                </p>
              </div>
            </div>
            <div className="flex flex-col overflow-hidden rounded-xl w-full">
              <div className="flex bg-[#002C12] border-b border-white/10 text-[#00FF6A] w-full text-xs px-4 py-3">
                <Trans id="affiliates.logged_out.step_3">Step 3</Trans>
              </div>
              <div className="flex flex-col gap-6 p-6 bg-dark-1">
                <div className="flex gap-2.5 items-center">
                  <Tip className="!size-4 text-light-3" />
                  <p className="text-lg text-light-1 font-bold">
                    Earn Commission
                  </p>
                </div>
                <p className="text-light-3 font-semibold text-sm">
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
          <div className="grid grid-cols-3 gap-5 max-md:grid-cols-2 max-sm:grid-cols-1">
            {TierList.map((tier, i) => (
              <TierCard key={i} tier={tier} locked={false} />
            ))}
          </div>
        </div>
        <div className="flex w-full flex-col gap-4">
          <div className="text-xs font-semibold text-light-4">
            <Trans id="affiliates.logged_out.faq">
              Frequently Asked Questions
            </Trans>
          </div>
          <div className="flex flex-col gap-3">
            {questions.map((question, index) => (
              <AccordionItem
                key={`faq-${index}`}
                id={`faq-${index}`}
                title={question.title.message || ""}
                content={question.answer.message || ""}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignedoutWelcome;
