import { LegalPoliciesPageProps } from "@/features/legal/types";

const LegalPoliciesPage = ({ title, content }: LegalPoliciesPageProps) => {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <span className="text-lg font-semibold text-light-2">{title}</span>
      </div>
      {content.map((policy, index) => (
        <div key={index} className="flex flex-col gap-2.5">
          {policy.title && (
            <span className="font-semibold text-light-3">{policy.title}</span>
          )}

          {policy.content && (
            <div className="text-sm font-semibold leading-relaxed text-light-4">
              {policy.content}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default LegalPoliciesPage;
