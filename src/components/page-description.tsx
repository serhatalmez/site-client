/* eslint-disable @typescript-eslint/no-explicit-any */
import { i18n } from "@lingui/core";

import type { PageSettings } from "@/lib/sanity/sanity";
import renderBlock from "@/utils/render-block";
import { Button } from "./ui/button";
import { ChevronDown } from "lucide-react";

interface Props {
  data: PageSettings["pageDescription"];
}

export default function PageDescription({ data }: Props) {
  if (!data?.descriptionTitle || !data?.descriptionContentList) return <></>;

  return (
    <div className="relative bg-dark-2 rounded-lg p-4 pb-0 overflow-hidden">
      <input type="checkbox" id="desc-expand-toggle" className="peer hidden" />

      <label
        className="flex justify-between items-center pb-4 cursor-pointer"
        htmlFor="desc-expand-toggle"
      >
        <h1 className="font-bold text-light-1">{data.descriptionTitle}</h1>
        <Button variant="link" size={"icon"}>
          <ChevronDown className="!size-5" />
        </Button>
      </label>

      <div className="grid transition-all duration-200 grid-rows-[0fr] peer-checked:grid-rows-[1fr] ease-in-out overflow-hidden opacity-0 peer-checked:opacity-100">
        <div className="overflow-hidden">
          <div className="[column-count:2] [column-gap:2rem]">
            {data.descriptionContentList.map((group) => {
              return group.contentItem?.map((block: any, index: number) => (
                <span key={block._key || index} className="break-inside-avoid">
                  {renderBlock(block)} <br />
                </span>
              ));
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
