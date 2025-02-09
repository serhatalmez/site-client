import { twMerge } from "tailwind-merge";

import { Icons } from "@/constants/icons";

import { Button } from "./ui/button";

interface CaseTagSelectorProps {
  selectedTag: string;
  setSelectedTag: (tag: string) => void;
}

export const CASE_TAGS = {
  LOW_RISK: { label: "Low Risk", icon: Icons.LowRisk },
  MEDIUM_RISK: { label: "Medium Risk", icon: Icons.MediumRisk },
  HIGH_RISK: { label: "High Risk", icon: Icons.HighRisk },
};

const CaseTags = ({ tags }: { tags: (keyof typeof CASE_TAGS)[] }) => {
  return (
    <div className="grid auto-cols-auto grid-flow-col gap-1">
      {Object.entries(CASE_TAGS)
        .filter(([key]) => tags.includes(key as keyof typeof CASE_TAGS))
        .map(([index, tag]) => (
          <div
            key={index}
            className={twMerge(
              "h-6 rounded text-[10px] bg-gray-secondary text-foreground shadow-gray flex items-center justify-center px-1.5",
            )}
          >
            <div className="flex items-center gap-1">
              <tag.icon className="!size-2" />
              {tag.label}
            </div>
          </div>
        ))}
    </div>
  );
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
            "h-7 rounded text-xs hover:text-white",
            selectedTag === index && "!text-gold-main",
          )}
          onClick={() => {
            if (selectedTag === index) {
              setSelectedTag("");
            } else {
              setSelectedTag(index);
            }
          }}
        >
          <div className="flex items-center gap-1.5">
            <tag.icon className="!size-3" />
            {tag.label}
          </div>
        </Button>
      ))}
    </div>
  );
};

export { CaseTags, CaseTagSelector };
