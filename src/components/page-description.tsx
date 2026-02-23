 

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
    <div className="group relative flex flex-col gap-6 overflow-hidden rounded-2xl bg-dark-3 p-6 shadow-lg backdrop-blur-sm">
      <input type="checkbox" id="desc-expand-toggle" className="hidden" />

      <div className="relative max-h-[200px] overflow-hidden transition-[max-height] duration-500 ease-in-out group-has-[#desc-expand-toggle:checked]:max-h-full">
        <div className="flex flex-col gap-10 pb-4 md:gap-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10 lg:gap-12">
            <div className="flex max-w-prose flex-col space-y-4">
            <h2 className="text-xl font-semibold tracking-tight text-light-4 sm:text-2xl md:text-3xl">
              {data.descriptionTitle}
            </h2>
            <div className="flex flex-col space-y-4 text-sm leading-relaxed text-light-3 sm:text-base">
              {leftBlocks.map((block: any, index: number) => (
                <div key={block._key || index} className="text-inherit">
                  {renderBlock(block)}
                </div>
              ))}
            </div>
          </div>

          <div className="flex max-w-prose flex-col space-y-4">
            <div className="flex flex-col space-y-4 text-sm leading-relaxed text-light-3 sm:text-base">
              {rightBlocks.map((block: any, index: number) => (
                <div key={block._key || index}>
                  {renderBlock(block)}
                </div>
              ))}
            </div>
          </div>
        </div>

        {faqData?.faqTitle && faqData?.faqItems && (
          <div className="flex flex-col gap-6 md:gap-8">
            <h2 className="text-xl font-semibold tracking-tight text-light-4 sm:text-2xl">
              {faqData.faqTitle}
            </h2>
            <div className="flex flex-col gap-6">
              {faqData.faqItems?.map((group: any, index: number) => (
                <div key={index} className="text-inherit">
                  <h3 className="mb-2 text-base font-semibold text-light-4 sm:text-lg">
                    {group.question}
                  </h3>
                  <div className="text-sm leading-relaxed text-light-3 sm:text-base">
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

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-dark-3 to-transparent transition-opacity duration-300 group-has-[#desc-expand-toggle:checked]:opacity-0" />
      </div>

      <div className="relative z-10 flex justify-center">
        <Button
          asChild
          className="inline-block cursor-pointer select-none border border-dark-3 bg-dark-2 text-light-1 hover:bg-dark-3 hover:shadow-md"
        >
          <label htmlFor="desc-expand-toggle">
            <span className="flex items-center gap-2 group-has-[#desc-expand-toggle:checked]:hidden">
              Show More <ChevronDown className="size-4" />
            </span>
            <span className="hidden items-center gap-2 group-has-[#desc-expand-toggle:checked]:flex">
              Show Less <ChevronDown className="size-4 rotate-180" />
            </span>
          </label>
        </Button>
      </div>

    </div>
  );
}
