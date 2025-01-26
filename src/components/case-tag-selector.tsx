import { twMerge } from "tailwind-merge";

import { Icons } from "@/constants/icons";

import { Button } from "./ui/button";

interface CaseTagSelectorProps {
  selectedTag: string;
  setSelectedTag: (tag: string) => void;
}

const CASE_TAGS = {
  LOW_RISK: { label: "Low Risk", icon: Icons.LowRisk },
  MEDIUM_RISK: { label: "Medium Risk", icon: Icons.MediumRisk },
  HIGH_RISK: { label: "High Risk", icon: Icons.HighRisk },
};

const CaseTagSelector: React.FC<CaseTagSelectorProps> = ({
  selectedTag,
  setSelectedTag,
}) => {
  return (
    <div className="flex w-full gap-2">
      {Object.entries(CASE_TAGS).map(([index, tag]) => (
        <Button
          key={index}
          variant="secondary"
          className={twMerge(
            "h-8 rounded-xl text-xs hover:text-white/50",
            selectedTag === index && "text-gold-main",
          )}
          onClick={() => setSelectedTag(index)}
        >
          <div className="flex items-center gap-1">
            <tag.icon className="!size-4" />
            {tag.label}
          </div>
        </Button>
      ))}
    </div>
  );
};

export { CaseTagSelector };
