/* eslint-disable react-hooks/rules-of-hooks */

"use client";

import React, { useState } from "react";
import { twMerge } from "tailwind-merge";

import { questions } from "@/app/faq/constants/questions";
import { Icons } from "@/constants/icons";

function Faq() {
  const [selectedQuestion, setSelectedQuestion] = useState<
    (typeof questions)[0] | null
  >(null);
  return (
    <div className="w-full px-14 pt-8">
      <div className="flex items-center gap-2.5 text-white">
        <Icons.Info className="size-5 text-gold-main" />
        <span className="text-xl">Frequently Asked Questions</span>
      </div>

      <div className="flex size-full flex-col gap-4 pt-4">
        {questions.map((question, index) => (
          <div
            key={index}
            className={twMerge(
              "flex w-full flex-col gap-4 overflow-hidden rounded-md border border-gray-b bg-dark-secondary px-6 py-4",
              "transition-all duration-200 ease-in-out",
              selectedQuestion === questions[index] ? "h-auto" : "max-h-14",
            )}
          >
            <div className="flex w-full items-center justify-between text-white">
              <span>{question.title}</span>
              <div
                className={twMerge(
                  "flex cursor-pointer items-center justify-center",
                  selectedQuestion === questions[index]
                    ? "rotate-180 transform"
                    : "rotate-0 transform",
                )}
                onClick={() =>
                  setSelectedQuestion(
                    selectedQuestion === questions[index]
                      ? null
                      : questions[index],
                  )
                }
              >
                <Icons.Chevron />
              </div>
            </div>
            <div
              className="w-full text-white/50"
              dangerouslySetInnerHTML={{ __html: question.answer }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Faq;
