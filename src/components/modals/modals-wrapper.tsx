"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import { BigWin } from "@/components/modals/big-win";
import { CaseInspector } from "@/components/modals/case-inspector";
import { ChatTipModal } from "@/components/modals/chat-tip";
import { EnableTwoFactor } from "@/components/modals/enable-two-factor";
import { Event } from "@/components/modals/event";
import InfoCardModal from "@/components/modals/info-card-modal";
import { InspectRewardCard } from "@/components/modals/instpect-reward-case";
import { KYC } from "@/components/modals/kyc";
import { KYCInfo } from "@/components/modals/kyc-info";
import { Visitor } from "@/components/modals/kyc-visitor";
import { OtherProfile } from "@/components/modals/other-profile";
import { ProvablyFairModal } from "@/components/modals/provably-fair-modal";
import RainTip from "@/components/modals/rain-tip";
import { RedeemAffiliate } from "@/components/modals/redeem-affiliate";
import { SelfBan } from "@/components/modals/self-ban";
import { SSOModal } from "@/components/modals/sso-modal";
import { TipModal } from "@/components/modals/TipModal";
import { Vault } from "@/components/modals/vault";
import { VerifyTwoFactor } from "@/components/modals/verify-two-factor";
import { XPBreakdown } from "@/components/modals/xp-breakdown";

import { Cashier } from "./cashier";
import RulesCardModal from "./rules-card-modal";

export default function ModalsWrapper() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  if (!mounted) return null; // stops hydration errors

  return createPortal(
    <>
      <RedeemAffiliate />
      <XPBreakdown />
      <SelfBan />
      <KYC />
      <BigWin />
      <OtherProfile />
      <TipModal />
      <CaseInspector />
      <EnableTwoFactor />
      <VerifyTwoFactor />
      <InfoCardModal />
      <RulesCardModal />
      <Vault />
      <Visitor />
      <KYCInfo />
      <ChatTipModal />
      <RainTip />
      <ProvablyFairModal />
      <Cashier />
      <SSOModal />
      <Event />
      <InspectRewardCard />
    </>,
    document.body,
  );
}
