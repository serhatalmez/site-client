/* eslint-disable react-hooks/rules-of-hooks */

"use client";

import React, { useState } from "react";
import { twMerge } from "tailwind-merge";

import { questions } from "@/app/faq/constants/questions";
import { Icons } from "@/constants/icons";

function FAQClient() {
  const [selectedQuestion, setSelectedQuestion] = useState<
    (typeof questions)[0] | null
  >(null);

  return (
    <div className="main-padding w-full">
      <div className="flex items-center gap-3 text-white">
        <Icons.Info className="size-6 text-gold-main" />
        <span className="text-[24px]">Frequently Asked Questions</span>
      </div>

      <div className="mt-6 flex size-full flex-col gap-4">
        {questions.map((question, index) => (
          <div
            key={index}
            className={twMerge(
              "flex w-full cursor-pointer flex-col gap-4 overflow-hidden rounded shadow-dark-secondary-box bg-dark-secondary px-6 py-4",
              "transition-all duration-200 ease-in-out",
              selectedQuestion === questions[index] ? "h-auto" : "max-h-14",
            )}
            onClick={() =>
              setSelectedQuestion(
                selectedQuestion === questions[index] ? null : questions[index],
              )
            }
          >
            <div className="flex w-full items-center justify-between text-white">
              <span>{question.title}</span>
            </div>
            <div
              className="w-full text-sm text-foreground"
              dangerouslySetInnerHTML={{ __html: question.answer }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default FAQClient;
