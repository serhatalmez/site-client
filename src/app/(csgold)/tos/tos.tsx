"use client";

import { Trans } from "@lingui/react/macro";
import React, { useState } from "react";
import { twMerge } from "tailwind-merge";

import { tosMatters } from "@/app/(csgold)/tos/constants/matters";

export default function TOSClient() {
  const [selectedSection, setSelectedSection] = useState<number | null>(null);

  const introContent = [
    {
      content: `CSGOLD is operated by Opuline LTD (Reg. Number: HE459095), located at Kalymnou 1, Larnaca, Cyprus.`,
    },
    {
      content: `We appreciate you taking the time to review the Terms and Conditions of Use ("Terms of Use," "Terms," or "Agreement") presented by CSGOLD ("We," "Us," or "Our"). Through our website <a href="https://csgold.gg">(https://csgold.gg/)</a>, mobile application ("App"), and additional services ("Services"), we offer you ("You," "Your," "User," or "Users") access under the conditions of this Agreement. This document outlines both what you can expect from us at CSGOLD and what we expect from you as users.`,
    },
    {
      content: `By accessing or using the content, services, and tools provided on our site, you indicate your acceptance of these terms without any reservations or limitations. These terms establish a binding legal agreement governing your interaction with our site and services, and remain in effect even after your use of the site has ended. If you do not agree with any part of these terms, we request that you refrain from using our site.`,
    },
    {
      content: `We provide you access to the Website and permission to use our Services strictly for personal and entertainment purposes. The main purpose of our Website and Services is to deliver gaming experiences and/or provide access to various features available on the Website`,
    },
    {
      content: `We guarantee that all outcomes on our Site are generated through a system that is provably fair, and rewards are distributed in line with those results. You accept that the system's decision is final, and any interface errors do not entitle you to any items displayed on the Site.`,
    },
    {
      content: `Before creating a CSGOLD account ("Account"), accessing the Website, or engaging with CSGOLD in any way, we encourage you to carefully read this Agreement. If you have any questions regarding the Terms or the Privacy Policy, please contact us at support@csgold.bet.`,
    },
  ];

  return (
    <div className="main-padding w-full">
      <div className="mb-6 flex items-center gap-3 text-white">
        <span className="text-2xl font-bold">
          <Trans id="tos.title.1">Terms of Service</Trans>
        </span>
      </div>

      <div className="mb-6 text-sm leading-tight">
        {introContent.map((paragraph, index) => (
          <p
            key={`intro-${index}`}
            className="mb-4 text-foreground"
            dangerouslySetInnerHTML={{ __html: paragraph.content }}
          />
        ))}
      </div>

      <div className="flex size-full flex-col gap-4">
        {tosMatters.map((matter, index) => (
          <div
            key={`tos-matter-${index}`}
            className={twMerge(
              "flex w-full cursor-pointer flex-col gap-4 overflow-hidden rounded shadow-dark-2-box bg-dark-2 px-6 py-4",
              "transition-all duration-200 ease-in-out space-y-2",
              selectedSection === index ? "h-auto" : "max-h-14",
            )}
            onClick={() =>
              setSelectedSection(selectedSection === index ? null : index)
            }
          >
            <div className="flex w-full items-center justify-between text-white">
              <span>
                {index + 1}.<span className="ml-2">{matter.title}</span>
              </span>
            </div>
            <div
              className="w-full text-sm text-foreground"
              dangerouslySetInnerHTML={{ __html: matter.explanation }}
            />
          </div>
        ))}
      </div>
      <p className="mt-6 text-sm text-foreground">
        <Trans id="tos.description.1">
          Using CSGOLD as a trading platform may result in your account being
          locked.
        </Trans>
      </p>
    </div>
  );
}
