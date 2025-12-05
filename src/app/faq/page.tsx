"use client";

import React, { useEffect, useState } from "react";
import { AccordionItem } from "@/components/accordion";
import { getFaqBySlug } from "@/lib/sanity/getPage";
import { headers } from "next/headers";

interface FaqItem {
  _key: string;
  question: string;
  answer: string;
}

export default async function FAQPage() {
  const h = headers();
    const pathname = (await h).get("x-invoke-path") || ""; 
  
    const slug = pathname.replace("/", "") || "home";

  const [faq, setFaq] = useState<{ faqTitle: string; faqItems: FaqItem[] } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchFaq() {
      setLoading(true);
      const data = await getFaqBySlug(slug);
      setFaq(data);
      setLoading(false);
    }

    fetchFaq();
  }, [slug]);

  if (loading) return <div>Loading FAQs...</div>;
  if (!faq || !faq.faqItems || faq.faqItems.length === 0) return null;

  return (
    <div className="main-padding flex w-full flex-col gap-6">
      <h1 className="text-3xl font-bold text-white">{faq.faqTitle || "Frequently Asked Questions"}</h1>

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
