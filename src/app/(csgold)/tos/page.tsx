import React from "react";

import { introContent, tosMatters } from "@/app/(csgold)/tos/constants/matters";
import { AccordionItem } from "@/components/accordion";

export default function TOSPage() {
  const content = introContent
    .map((paragraph) => paragraph.content)
    .join("<br/><br/>");

  return (
    <div className="main-padding max-w-screen-md flex w-full flex-col gap-6">
      <h1 className="text-3xl font-bold text-white">
        {/* {t({
            id: "tos.title.1",
            message: "Terms of Service",
          })} */}
        Terms of Service
      </h1>

      <p
        className="mb-3 text-light-3 text-sm font-medium leading-tight"
        dangerouslySetInnerHTML={{ __html: content }}
      />

      <div className="flex size-full flex-col gap-4">
        {tosMatters.map((matter, index) => (
          <AccordionItem
            key={`tos-${index}`}
            id={`tos-${index}`}
            title={`${index + 1}. ${matter.title}`}
            content={matter.explanation}
          />
        ))}
      </div>
    </div>
  );
}
