import { twMerge } from "tailwind-merge";

import HighRiskIcon from "@/icons/high_risk.svg";
import LowRiskIcon from "@/icons/low_risk.svg";
import MediumRiskIcon from "@/icons/medium_risk.svg";

import { Button } from "./ui/button";
interface CaseTagSelectorProps {
  selectedTag: string;
  setSelectedTag: (tag: string) => void;
}

export const CASE_TAGS = {
  LOW_RISK: {
    label: "Low Risk",
    icon: LowRiskIcon,
    selectClassName: "focus:bg-[#25392E] !text-green-1",

    colors: {
      background: "#25392E",
      text: "#58F67B",
    },
  },
  MEDIUM_RISK: {
    label: "Medium Risk",
    icon: MediumRiskIcon,
    selectClassName: "focus:bg-[#463124] !text-[#FF9640]",
    colors: {
      background: "#463124",
      text: "#FF9640",
    },
  },
  HIGH_RISK: {
    label: "High Risk",
    icon: HighRiskIcon,
    selectClassName: "focus:bg-[#46242B] !text-red-2",
    colors: {
      background: "#46242B",
      text: "#FF4D4D",
    },
  },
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
              "rounded text-[10px] flex items-center justify-center px-2 py-1",
            )}
            style={{
              background: tag.colors.background,
              color: tag.colors.text,
            }}
          >
            <div className="flex items-center gap-1">
              <div className="text-[10px]">{tag.label}</div>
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
            selectedTag === index && "!text-yellow-2",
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
