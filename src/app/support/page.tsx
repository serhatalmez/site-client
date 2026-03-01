"use client";

import { questions } from "@/app/faq/constants/questions";
import { AccordionItem } from "@/components/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAppStore } from "@/features/app/store";
import {
  SupportContent,
  SupportContentSection,
} from "@/features/legal/constants/support";
import Search from "@/icons/search.svg";
import SupportEmblem from "@/icons/support_emblem.svg";
import { Crisp } from "crisp-sdk-web";
import Image from "next/image";
import { useState } from "react";
const SupportPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const renderContentBlock = (content: SupportContentSection) => {
    return (
      <AccordionItem
        key={content.title}
        id={content.title}
        title={content.title}
        content={
          <div className="mt-4 flex flex-col gap-4">
            {content.content.map((item, index) => (
              <div key={index} className="flex flex-col gap-2">
                {item.subtitle && (
                  <h3 className="text-sm font-semibold text-light-1">
                    {item.subtitle}
                  </h3>
                )}
                {item.description && (
                  <p className="text-sm text-light-4">{item.description}</p>
                )}
              </div>
            ))}
          </div>
        }
      />
    );
  };

  const handleContactSupport = () => {
    const isCrispOpen = useAppStore.getState().supportOpen;

    useAppStore.setState((state) => ({
      ...state,
      supportOpen: !isCrispOpen,
    }));

    if (isCrispOpen) {
      Crisp.chat.hide();
    } else {
      Crisp.chat.show();
      Crisp.chat.open();
    }
  };

  return (
    <div className="flex flex-col gap-8 p-4 lg:px-36">
      <div className="flex flex-col items-center gap-4">
        <Image
          src="/assets/support_artwork.png"
          alt="Support Artwork"
          width={85}
          height={76}
        />
        <div className="flex flex-col gap-8">
          <div className="flex flex-col items-center gap-6">
            <h1 className="text-xl font-bold text-light-1">
              Need help finding something?
            </h1>
            <p className="text-sm font-semibold text-light-4">
              Search for anything CSGODiamonds related and we’ll do our best to
              find it, if not get in touch with us
            </p>
          </div>
          <div className="flex w-full items-center justify-between gap-2">
            <Input
              placeholder="Search a topic"
              variant={"secondary"}
              className="h-10 w-full rounded-lg text-sm placeholder:text-light-3 "
              icon={Search}
              iconClassName="text-light-3"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-3">
        {SupportContent.filter((content) =>
          content.title.toLowerCase().includes(searchQuery.toLowerCase()),
        ).map((content, index) => (
          <div key={index}>{renderContentBlock(content)}</div>
        ))}
      </div>
      <div className="flex items-center justify-between rounded-xl bg-light-5 p-4">
        <div className="flex items-center gap-6">
          <SupportEmblem className="size-12" />
          <div className="flex flex-col gap-2">
            <h3 className="text-base font-semibold text-light-1">
              Get in touch with us
            </h3>
            <p className="text-xs font-medium text-light-4">
              Still didn’t find what you’re looking for? Contact us and we will
              reply as soon as possible.
            </p>
          </div>
        </div>
        <Button
          variant={"green"}
          className="h-10 px-6"
          onClick={handleContactSupport}
        >
          Contact Support
        </Button>
      </div>
    </div>
  );
};

export default SupportPage;
