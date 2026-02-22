/* eslint-disable @typescript-eslint/no-explicit-any */
import { i18n } from "@lingui/core";

import type { PageSettings } from "@/lib/sanity/sanity";
import renderBlock from "@/utils/render-block";
import { Button } from "./ui/button";
import { ChevronDown } from "lucide-react";

interface Props {
  data: PageSettings["faq"];
}

export default function PageFAQ({ data }: Props) {
  if (!data?.faqTitle || !data?.faqItems) return <></>;

  return (
    <div className="relative bg-dark-1 rounded-lg p-4 pb-0 overflow-hidden">
      <input type="checkbox" id="faq-expand-toggle" className="peer hidden" />

      <label
        className="flex justify-between items-center pb-4 cursor-pointer"
        htmlFor="faq-expand-toggle"
      >
        <h1 className="font-bold text-light-1">{data.faqTitle}</h1>
        <Button variant="link" size={"icon"}>
          <ChevronDown className="!size-5" />
        </Button>
      </label>

      <div className="grid transition-all duration-200 grid-rows-[0fr] peer-checked:grid-rows-[1fr] ease-in-out overflow-hidden opacity-0 peer-checked:opacity-100">
        <div className="overflow-hidden">
          {data.faqItems?.map((group, index) => (
            <div key={index} className="mb-3">
              <h2 className="text-md font-semibold text-light-1 mb-2">
                {group.question}
              </h2>
              <div>
                {group.answer?.map((block: any) => (
                  <span key={block._key}>
                    {renderBlock(block)} <br />
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
