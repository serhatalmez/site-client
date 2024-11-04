/* eslint-disable react-hooks/rules-of-hooks */

"use client";

import Head from "next/head";
import React, { useState } from "react";

import { questions } from "@/app/faq/constants/questions";
import { Button } from "@/components/Button";
import { Icons } from "@/constants/icons";
import { twMerge } from "tailwind-merge";

function Faq() {
  const [selectedQuestion, setSelectedQuestion] = useState<typeof questions[0] | null>(null);
  return (
    <div className="w-full p-14">
      <div className="text-white flex items-center gap-3">
        <Icons.Info />
        <span>
          Frequently Asked Questions
        </span>
      </div>

      <div className="w-full h-full py-4 gap-5 flex flex-col">
        {questions.map((question, index) => (
          <div className={twMerge(
            "w-full px-6 py-4 bg-gray-05 border border-gray-b rounded-md flex flex-col gap-4 overflow-hidden",
            "transition-all duration-200 ease-in-out",
            selectedQuestion === questions[index] ? "h-auto" : "max-h-14",
          )}>
            <div className="w-full text-white flex justify-between items-center">
              <span>
                {question.title}
              </span>
              <div
                className={twMerge("cursor-pointer flex items-center justify-center",
                  selectedQuestion === questions[index] ? "transform rotate-180" : "transform rotate-0"
                )}
                onClick={() => setSelectedQuestion(selectedQuestion === questions[index] ? null : questions[index])}
              >
                <Icons.Chevron />
              </div>
            </div>
            <div className="w-full text-white/50" dangerouslySetInnerHTML={{ __html: question.answer }} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Faq;
