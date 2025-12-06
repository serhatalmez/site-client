"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { AccordionItem } from "@/components/accordion";
import { getFaqBySlug } from "@/lib/sanity/getPage";

interface FaqItem {
  _key: string;
  question: string;
  answer: string;
}

export default function FAQSection() {
  const pathname = usePathname();

  // convert path → slug ("/crash" → "crash")
  const slug = pathname.replace("/", "") || "home";

  const [faq, setFaq] = useState<{
    faqTitle: string;
    faqItems: FaqItem[];
  } | null>(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadFaq() {
      setLoading(true);
      const data = await getFaqBySlug(slug);

      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      setFaq(data);
      setLoading(false);
    }

    loadFaq();
  }, [slug]);

  if (loading) return null;
  if (!faq || !faq.faqItems?.length) return null;

  return (
    <div className="main-padding mt-12 flex w-full flex-col gap-6">
      <h2 className="text-2xl font-bold text-white">
        {faq.faqTitle || "Frequently Asked Questions"}
      </h2>

      <div className="flex w-full flex-col gap-3">
        {faq.faqItems.map((item, index) => (
          <AccordionItem
            key={item._key || `faq-${index}`}
            id={`faq-${index}`}
            title={item.question}
            content={item.answer}
          />
        ))}
      </div>
    </div>
  );
}
