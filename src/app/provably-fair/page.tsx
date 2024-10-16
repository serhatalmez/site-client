"use client";

import React, { useState } from "react";
import "@/app/provably-fair/page.scss";
import { verifiers } from "@/app/provably-fair/constants/verifiers";

const PROBFAIR: React.FC = () => {
  const [currentVerifierIndex, setCurrentVerifierIndex] = useState(0);

  const createMarkup = (html: string) => {
    return { __html: html };
  };

  const currentVerifier = verifiers[currentVerifierIndex];

  return (
    <div className="scoped-class-pages-probfair">
      <div className="container">
        <div className="header">
          <div className="icon"></div>
          <h1>PROVABLY FAIR</h1>
        </div>
        <div className="content-verifier-wrapper">
          <div className="content">
            <h2>What is provably fair?</h2>
            <p>
              Provably Fair is a system allowing players to verify that the site
              operates legitimately and doesn&apos;t tamper with game results.
              It leverages cryptography and third-party input to generate random
              values. At the end of the game, players can verify that the
              outcome was indeed determined by the original seed and inputs,
              thus proving that the game was fair.
            </p>
          </div>
          <div className="verifier">
            <div className="verifier-nav">
              {verifiers.map((verifier, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentVerifierIndex(index)}
                  className={currentVerifierIndex === index ? "active" : ""}
                >
                  {verifier.title}
                </button>
              ))}
            </div>
            <div className="verifier-content">
              <p
                dangerouslySetInnerHTML={createMarkup(
                  currentVerifier.description
                )}
              />
              <div
                className="iframe-container"
                dangerouslySetInnerHTML={createMarkup(currentVerifier.iframe)}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PROBFAIR;
