import React from "react";

import { questions } from "@/app/faq/constants/questions";
import { AccordionItem } from "@/components/accordion";

export default function FAQPage() {
  return (
    <div className="flex w-full max-w-(--breakpoint-md) flex-col gap-6">
      <h1 className="text-3xl font-bold text-white">
        {/* {t({
            id: "faq.title.1",
            message: "Frequently Asked Questions",
          })} */}
        Frequently Asked Questions
      </h1>

      <div className="flex size-full flex-col gap-3">
        {questions.map((question, index) => (
          <AccordionItem
            key={`faq-${index}`}
            id={`faq-${index}`}
            title={question.title.message || ""}
            content={question.answer.message || ""}
          />
        ))}
      </div>
    </div>
  );
}
