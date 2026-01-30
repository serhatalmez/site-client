import { ChevronDownIcon } from "lucide-react";
import React from "react";
import { twMerge } from "tailwind-merge";

interface AccordionItemProps {
  id: string;
  title: string;
  content: string | React.ReactNode;
  className?: string;
  titleClassName?: string;
  contentClassName?: string;
}

export function AccordionItem({
  id,
  title,
  content,
  className,
  titleClassName,
  contentClassName,
}: AccordionItemProps) {
  return (
    <div
      className={twMerge(
        "group overflow-hidden rounded-lg bg-dark-2 transition-all duration-200 ease-in-out hover:bg-dark-3",
        className,
      )}
    >
      <input type="checkbox" id={`accordion-${id}`} className="peer sr-only" />
      <label
        htmlFor={`accordion-${id}`}
        className={twMerge(
          "flex w-full cursor-pointer items-center font-semibold justify-between px-6 py-4 text-white",
          titleClassName,
        )}
      >
        <span>{title}</span>
        <ChevronDownIcon className="size-5 peer-checked:rotate-90" />
      </label>
      <div className="max-h-0 overflow-hidden peer-checked:max-h-[99999px] transition-all duration-300 ease-in-out">
        {typeof content === "string" ? (
          <div
            className={twMerge(
              "px-6 pb-4 text-sm font-medium text-light-2",
              contentClassName,
            )}
            dangerouslySetInnerHTML={{ __html: content }}
          />
        ) : (
          <div
            className={twMerge(
              "px-6 pb-4 text-sm font-medium text-light-2",
              contentClassName,
            )}
          >
            {content}
          </div>
        )}
      </div>
    </div>
  );
}
