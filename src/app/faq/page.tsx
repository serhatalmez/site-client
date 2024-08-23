/* eslint-disable react-hooks/rules-of-hooks */
"use client";
import React, { useState } from "react";

import { questions } from "@/app/faq/constants/questions";

import "@/app/faq/page.scss";
import { Button } from "@/components/Button";
import Head from "next/head";


function FAQ() {
  return (
    <div className="scoped-class-pages-faq">
      <h5>FREQUENTLY ASKED QUESTIONS</h5>

      <Head>
        <title>CSGOLD | FAQ</title>
      </Head>

      {questions.map((question, tindex) => (
        <div
          className="questions"
          key={`questionQA-${tindex}`}
          id={`questionQA-${tindex}`}
        >
          {question.questions.map((question, qindex) => {
            const [isActive, setIsActive] = useState(false);

            return (
              <div
                key={`questionQA-${tindex}-a-${qindex}`}
                id={`questionQA-${tindex}-a-${qindex}`}
              >
                <Button
                  className={`w-full ${isActive ? "question-active" : ""}`}
                  onClick={() => setIsActive(!isActive)}
                >
                  <div className="q-title">{question.title}</div>
                  <div className="q-toggler">{/* LOOPY LOOK HERE */}</div>
                </Button>

                {isActive && (
                  <div id={`q${tindex}-a${qindex}`} className="answer">
                    <div className="splitter"></div>
                    <div
                      className="ans-content"
                      dangerouslySetInnerHTML={{ __html: question.answer }}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

export default FAQ;
