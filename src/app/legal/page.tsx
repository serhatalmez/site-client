"use client";

import { Tabs } from "@/components/tabs";
import { PrivacyPolicyContent } from "@/features/legal/constants/privacy-policy";
import { TermsOfServiceContent } from "@/features/legal/constants/tos";
import Hidden from "@/icons/hidden.svg";
import Legal from "@/icons/legal.svg";
import Question from "@/icons/question.svg";
import Rules from "@/icons/rules.svg";
import Tip from "@/icons/tip-rain.svg";
import { Trans } from "@lingui/react/macro";
import { useSearchParams } from "next/navigation";
import { useMemo } from "react";
import LegalFAQPage from "./components/faq";
import LegalPoliciesPage from "./components/policies";

const LegalPage = () => {
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab")?.toLowerCase();

  const tabs = [
    {
      name: <Trans id="legal.tab.faq">FAQ</Trans>,
      icon: Question,
    },
    {
      name: <Trans id="legal.tab.tos">Terms of Service</Trans>,
      icon: Rules,
    },
    {
      name: <Trans id="legal.tab.privacypolicy">Privacy Policy</Trans>,
      icon: Hidden,
    },
    {
      name: <Trans id="legal.tab.refundpolicy">Refund Policy</Trans>,
      icon: Tip,
    },
    {
      name: <Trans id="legal.tab.legalpolicy">Legal Policy</Trans>,
      icon: Legal,
    },
  ];

  const tabContents = [
    {
      content: <LegalFAQPage key="legal-faq-page" />,
      tabParam: "faq",
    },
    {
      content: (
        <LegalPoliciesPage
          key="terms-of-service-page"
          title={<Trans id="legal.tab.tos">Terms of Service</Trans>}
          content={TermsOfServiceContent}
        />
      ),
      tabParam: "tos",
    },
    {
      content: (
        <LegalPoliciesPage
          key="privacy-policy-page"
          title={<Trans id="legal.tab.privacypolicy">Privacy Policy</Trans>}
          content={PrivacyPolicyContent}
        />
      ),
      tabParam: "privacypolicy",
    },
    {
      content: <div>Refund Policy content goes here.</div>,
      tabParam: "refundpolicy",
    },
    {
      content: <div>Legal Policy content goes here.</div>,
      tabParam: "legalpolicy",
    },
  ];

  const defaultIndex = useMemo(() => {
    if (!tabParam) return 0;
    const tabIndex = tabContents.findIndex((tab) => tab.tabParam === tabParam);
    return tabIndex === -1 ? 0 : tabIndex;
  }, [tabParam]);

  const renderTabContent = (index: number) => {
    return <div className="w-full">{tabContents[index].content}</div>;
  };

  return (
    <Tabs
      tabs={tabs}
      showContent={false}
      mode="vertical"
      tabsClassName="w-full"
      buttonClassName="text-sm"
      containerClassName="gap-6"
      defaultIndex={defaultIndex}
      renderContent={renderTabContent}
      variant="dark"
    />
  );
};

export default LegalPage;
