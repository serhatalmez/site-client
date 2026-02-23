import { questions } from "@/app/faq/constants/questions";
import { AccordionItem } from "@/components/accordion";
import { Button } from "@/components/ui/button";
import { Trans } from "@lingui/react/macro";

const LegalFAQPage = () => {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <span className="text-lg font-semibold text-light-2">
          <Trans id="legal.faq.title">Frequently Asked Questions</Trans>
        </span>
        <Button variant={"white"} className="h-10 px-4 text-sm font-semibold">
          <Trans id="legal.faq.contactsupport">Contact Support </Trans>
        </Button>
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

export default LegalFAQPage;
