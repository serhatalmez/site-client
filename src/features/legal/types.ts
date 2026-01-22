interface LegalPoliciesContent {
  title: React.ReactNode;
  content: React.ReactNode;
}

interface LegalPoliciesPageProps {
  title: React.ReactNode;
  content: LegalPoliciesContent[];
}

export type { LegalPoliciesContent, LegalPoliciesPageProps };

