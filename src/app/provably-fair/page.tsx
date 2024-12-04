"use client";

import React, { useState } from "react";

import { verifiers } from "@/app/provably-fair/constants/verifiers";
import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";

const ProbablyFair: React.FC = () => {
  const [currentVerifierIndex, setCurrentVerifierIndex] = useState(0);

  const createMarkup = (html: string) => {
    return { __html: html };
  };

  const currentVerifier = verifiers[currentVerifierIndex];

  return (
    <div className="relative flex w-full justify-center py-4">
      <div className="main-padding flex w-full flex-col gap-3 text-white lg:gap-6 lg:py-4">
        <div className="flex items-center gap-2 text-white">
          <span className="text-2xl text-gold-main">
            <Icons.ProbFair />
          </span>
          <span className="text-lg">Provably Fair</span>
        </div>
        <div className="h-px w-full bg-gray-secondary" />
        <div className="relative grid w-full grid-flow-row grid-cols-3 gap-2 rounded-md border border-gray-secondary bg-gray-main text-white lg:flex lg:w-fit lg:gap-2 lg:p-1">
          {verifiers.map((verifier, index) => (
            <Button
              variant={currentVerifierIndex === index ? "default" : "ghost"}
              size={"sm"}
              key={index}
              onClick={() => setCurrentVerifierIndex(index)}
            >
              {verifier.title}
            </Button>
          ))}
        </div>
        <div className="flex min-h-[70vh] w-full flex-col gap-4 rounded-md border border-gray-17 bg-dark-secondary p-6 lg:flex-row">
          <div
            className="h-1/2 w-full text-white/50 lg:h-full lg:w-1/2"
            dangerouslySetInnerHTML={createMarkup(currentVerifier.description)}
          />
          <div
            className="iframe-container h-1/2 w-full lg:h-full lg:w-1/2"
            dangerouslySetInnerHTML={createMarkup(currentVerifier.iframe)}
          />
        </div>
      </div>
    </div>
  );
};

export default ProbablyFair;
