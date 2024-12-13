"use client";

import React, { useState } from "react";
import { twMerge } from "tailwind-merge";

import { tosMatters } from "@/app/tos/constants/matters";
import { Icons } from "@/constants/icons";

export default function TOSClient() {
  const [selectedSection, setSelectedSection] = useState<number | null>(null);

  const introContent = [
    {
      content: `CSGOLD.bet is operated by Opuline LTD (Reg. Number: HE459095), located at Kalymnou 1, Larnaca, Cyprus.`,
    },
    {
      content: `We appreciate you taking the time to review the Terms and Conditions of Use ("Terms of Use," "Terms," or "Agreement") presented by CSGOLD.bet ("We," "Us," or "Our"). Through our website <a href="https://csgold.bet">(https://csgold.bet/)</a>, mobile application ("App"), and additional services ("Services"), we offer you ("You," "Your," "User," or "Users") access under the conditions of this Agreement. This document outlines both what you can expect from us at CSGOLD.bet and what we expect from you as users.`,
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
      content: `Before creating a CSGOLD.bet account ("Account"), accessing the Website, or engaging with CSGOLD.bet in any way, we encourage you to carefully read this Agreement. If you have any questions regarding the Terms or the Privacy Policy, please contact us at support@csgold.bet.`,
    },
  ];

  return (
    <div className="main-padding w-full p-8">
      <div className="mb-4 flex items-center gap-2.5 text-white">
        <Icons.Info className="size-5 text-gold-main" />
        <span className="text-xl">Terms of Service</span>
      </div>

      <div className="mb-6">
        {introContent.map((paragraph, index) => (
          <p
            key={`intro-${index}`}
            className="mb-4 text-white"
            dangerouslySetInnerHTML={{ __html: paragraph.content }}
          />
        ))}
      </div>

      <div className="flex size-full flex-col gap-4">
        {tosMatters.map((matter, index) => (
          <div
            key={`tos-matter-${index}`}
            className={twMerge(
              "flex w-full cursor-pointer flex-col gap-4 overflow-hidden rounded-md border border-gray-b bg-dark-secondary px-6 py-4",
              "transition-all duration-200 ease-in-out",
              selectedSection === index ? "h-auto" : "max-h-14",
            )}
            onClick={() =>
              setSelectedSection(selectedSection === index ? null : index)
            }
          >
            <div className="flex w-full items-center justify-between text-white">
              <span className="text-gold-main">
                {index + 1}. {matter.title}
              </span>
              <div
                className={twMerge(
                  "flex items-center justify-center",
                  selectedSection === index
                    ? "rotate-180 transform"
                    : "rotate-0 transform",
                )}
              >
                <Icons.Chevron />
              </div>
            </div>
            <div
              className="w-full text-white/50"
              dangerouslySetInnerHTML={{ __html: matter.explanation }}
            />
          </div>
        ))}
      </div>
      <p className="mt-6 text-white">
        Using CSGOLD.bet as a trading platform may result in your account being
        locked.
      </p>
    </div>
  );
}
