/* eslint-disable react-hooks/rules-of-hooks */

"use client";

import React, { useState } from "react";
import { twMerge } from "tailwind-merge";

import { questions } from "@/app/faq/constants/questions";

function FAQClient() {
  const [selectedQuestion, setSelectedQuestion] = useState<
    (typeof questions)[0] | null
  >(null);

  return (
    <div className="w-full main-padding">
      <div className="flex items-center gap-3 mb-6 text-white">
        <span className="text-2xl font-bold">Frequently Asked Questions</span>
      </div>

      <div className="flex flex-col gap-4 size-full">
        {questions.map((question, index) => (
          <div
            key={index}
            className={twMerge(
              "flex w-full cursor-pointer flex-col gap-4 overflow-hidden rounded shadow-dark-secondary-box bg-dark-secondary px-6 py-4",
              "transition-all duration-200 ease-in-out",
              selectedQuestion === questions[index] ? "h-auto" : "h-14",
            )}
            onClick={() =>
              setSelectedQuestion(
                selectedQuestion === questions[index] ? null : questions[index],
              )
            }
          >
            <div className="flex items-center justify-between w-full text-white">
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
