import { AccordionItem } from "@/components/accordion";
import { questions } from "@/features/affiliates/constants";
import { Trans } from "@lingui/react/macro";

const AffiliateFAQ = () => {
  return (
    <div className="flex w-full flex-col gap-4">
      <div className="text-xs font-semibold text-light-4">
        <Trans id="affiliates.logged_out.faq">Frequently Asked Questions</Trans>
      </div>
      <div className="flex flex-col gap-3">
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
};

export default AffiliateFAQ;
