/* eslint-disable @typescript-eslint/no-explicit-any */
import { i18n } from "@lingui/core";

import type { PageSettings } from "@/lib/sanity/sanity";

interface Props {
  data: PageSettings["pageDescription"];
}

const PageDescription = ({ data }: Props) => {
  if (!data?.descriptionTitle || !data?.descriptionContentList) return null;

  // Render block content (simple Portable Text renderer)
  const renderBlock = (block: any) => {
    const text = block.children?.map((c: any) => c.text).join("") || "";

    switch (block.style) {
      case "h1":
        return <h1 className="mb-2 text-xl font-bold">{text}</h1>;
      case "h2":
        return <h2 className="mb-2 text-lg font-semibold">{text}</h2>;
      case "h3":
        return <h3 className="mb-2 text-base font-semibold">{text}</h3>;
      default:
        if (block.listItem) {
          return <li className="mb-1 ml-6 list-disc text-light-2">{text}</li>;
        }
        return <p className="mb-2 text-light-2">{text}</p>;
    }
  };

  return (
    <div className="relative bg-dark-5">
      <input type="checkbox" id="expand-toggle" className="peer hidden" />

      {/* MAIN CONTENT */}
      <div className="max-h-[200px] overflow-hidden transition-all duration-300 ease-in-out peer-checked:max-h-none">
        <div className="container mx-auto p-6">
          {/* Title */}
          <h1 className="mb-4 text-xl font-bold text-light-1">
            {data.descriptionTitle}
          </h1>

          {/* Content List */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {data.descriptionContentList.map((group) => (
              <div key={group._key} className="space-y-3">
                {group.contentItem?.map((block: any) => (
                  <div key={block._key}>{renderBlock(block)}</div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SHOW MORE / LESS */}
      <div className="absolute bottom-0 left-0 z-10 w-full pb-3 peer-checked:relative peer-checked:pb-6">
        {/* Gradient Fade */}
        <div
          className="pointer-events-none absolute bottom-0 left-0 h-60 w-full transition-opacity duration-300 ease-in-out peer-checked:opacity-0"
          style={{
            background: "linear-gradient(transparent, rgb(15, 15, 15))",
          }}
        />

        {/* Button */}
        <div className="relative z-10 flex justify-center px-6">
          <label
            htmlFor="expand-toggle"
            className="inline-flex h-10 cursor-pointer items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            {/* Show More */}
            <span className="peer-checked:hidden">
              {i18n._({
                id: "info_more.show_more",
                message: "Show More",
              })}
            </span>

            {/* Show Less */}
            <span className="hidden peer-checked:inline">
              {i18n._({
                id: "info_more.show_less",
                message: "Show Less",
              })}
            </span>
          </label>
        </div>
      </div>
    </div>
  );
};

export default PageDescription;
