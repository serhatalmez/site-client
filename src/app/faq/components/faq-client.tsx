"use client";

import { Trans } from "@lingui/react/macro";
import React, { useState } from "react";
import { twMerge } from "tailwind-merge";

import { questions } from "../constants/questions";
import { i18n } from "@lingui/core";

function FAQClient() {
  const [selectedQuestion, setSelectedQuestion] = useState<number | null>(null);

  return (
    <div className="main-padding w-full">
      <div className="mb-6 flex items-center gap-3 text-white">
        <span className="text-2xl font-bold">
          <Trans id="faq.title.1">Frequently Asked Questions</Trans>
        </span>
      </div>

      <div className="flex size-full flex-col gap-4">
        {questions.map((question, index) => (
          <div
            key={index}
            className={twMerge(
              "flex w-full cursor-pointer flex-col gap-4 overflow-hidden rounded shadow-dark-2-box bg-dark-2 px-6 py-4",
              "transition-all duration-200 ease-in-out",
              selectedQuestion === index ? "h-auto" : "h-12",
            )}
            onClick={() =>
              setSelectedQuestion(selectedQuestion === index ? null : index)
            }
          >
            <div className="flex w-full items-center justify-between text-white">
              <span>{i18n._(question.title)}</span>
            </div>
            <div className="w-full text-sm text-foreground">
              {i18n._(question.answer)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FAQClient;
