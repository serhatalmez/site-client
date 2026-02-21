import { LegalPoliciesPageProps } from "@/features/legal/types";

const LegalPoliciesPage = ({ title, content }: LegalPoliciesPageProps) => {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <span className="text-light-2 font-semibold text-lg">{title}</span>
      </div>
      {content.map((policy, index) => (
        <div key={index} className="flex flex-col gap-2.5">
          {policy.title && (
            <span className="text-light-3 font-semibold">{policy.title}</span>
          )}

          {policy.content && (
            <div className="text-light-4 text-sm font-semibold leading-relaxed">
              {policy.content}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default LegalPoliciesPage;
