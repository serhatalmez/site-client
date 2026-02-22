/* eslint-disable @typescript-eslint/no-explicit-any */

import type { PageSettings } from "@/lib/sanity/sanity";
import renderBlock from "@/utils/render-block";
import { ChevronDown } from "lucide-react";
import { Button } from "./ui/button";

interface Props {
  data: PageSettings["pageDescription"];
  faqData?: PageSettings["faq"];
}

export default function PageDescription({ data, faqData }: Props) {
  if (!data?.descriptionTitle || !data?.descriptionContentList) return null;

  const allBlocks = data.descriptionContentList.flatMap(
    (group: any) => group.contentItem || []
  );
  const midPoint = Math.ceil(allBlocks.length / 2);
  const leftBlocks = allBlocks.slice(0, midPoint);
  const rightBlocks = allBlocks.slice(midPoint);

  return (
    <div className="group relative flex flex-col gap-6 rounded-2xl shadow-lg p-6 bg-dark-3 backdrop-blur-sm overflow-hidden">
      <input type="checkbox" id="desc-expand-toggle" className="hidden" />

      <div className="relative overflow-hidden transition-[max-height] duration-500 ease-in-out max-h-[200px] group-has-[#desc-expand-toggle:checked]:max-h-full">
        <div className="flex flex-col gap-10 md:gap-12 pb-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 lg:gap-12">
            <div className="flex flex-col space-y-4 max-w-prose">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight text-light-1">
              {data.descriptionTitle}
            </h2>
            <div className="flex flex-col space-y-4 text-sm sm:text-base leading-relaxed text-light-1">
              {leftBlocks.map((block: any, index: number) => (
                <div key={block._key || index} className="text-inherit">
                  {renderBlock(block)}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col space-y-4 max-w-prose">
            <div className="flex flex-col space-y-4 text-sm sm:text-base leading-relaxed text-light-1">
              {rightBlocks.map((block: any, index: number) => (
                <div key={block._key || index} className="text-inherit">
                  {renderBlock(block)}
                </div>
              ))}
            </div>
          </div>
        </div>

        {faqData?.faqTitle && faqData?.faqItems && (
          <div className="flex flex-col gap-6 md:gap-8">
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-light-2">
              {faqData.faqTitle}
            </h2>
            <div className="flex flex-col gap-6">
              {faqData.faqItems?.map((group: any, index: number) => (
                <div key={index} className="text-inherit">
                  <h3 className="text-base sm:text-lg font-semibold text-light-2 mb-2">
                    {group.question}
                  </h3>
                  <div className="text-sm sm:text-base leading-relaxed text-light-1">
                    {group.answer?.map((block: any) => (
                      <span key={block._key}>
                        {renderBlock(block)} <br />
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-dark-3 to-transparent pointer-events-none group-has-[#desc-expand-toggle:checked]:opacity-0 transition-opacity duration-300" />
      </div>

      <div className="flex justify-center relative z-10">
        <Button
          asChild
          className="hover:shadow-md bg-dark-2 text-light-1 border border-dark-3 hover:bg-dark-3 select-none inline-block cursor-pointer"
        >
          <label htmlFor="desc-expand-toggle">
            <span className="flex items-center gap-2 group-has-[#desc-expand-toggle:checked]:hidden">
              Show More <ChevronDown className="w-4 h-4" />
            </span>
            <span className="hidden items-center gap-2 group-has-[#desc-expand-toggle:checked]:flex">
              Show Less <ChevronDown className="w-4 h-4 rotate-180" />
            </span>
          </label>
        </Button>
      </div>

    </div>
  );
}
