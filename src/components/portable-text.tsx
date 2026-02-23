import { urlForImage } from "@/lib/sanity/image";
import { PortableTextComponents } from "@portabletext/react";
import Image from "next/image";

export const portableTextComponents: PortableTextComponents = {
  types: {
    imageBlock: ({ value }) => {
      if (!value.asset) return null;

      return (
        <div className="my-8">
          <div className="relative overflow-hidden rounded-lg">
            <Image
              src={urlForImage(value).width(800).height(450).url()}
              alt={value.alt || "Blog image"}
              width={800}
              height={450}
              className="h-auto w-full"
              sizes="(max-width: 800px) 100vw, 800px"
            />
          </div>
          {value.caption && (
            <p className="mt-2 text-center text-sm text-light-3">
              {value.caption}
            </p>
          )}
          {value.attribution && (
            <p className="mt-1 text-center text-xs text-light-4">
              Credit: {value.attribution}
            </p>
          )}
        </div>
      );
    },

    codeBlock: ({ value }) => {
      return (
        <div className="my-8">
          {value.filename && (
            <div className="rounded-t-lg border-b border-dark-2 bg-dark-3 px-4 py-2 text-sm text-light-2">
              {value.filename}
            </div>
          )}
          <pre
            className={`overflow-x-auto bg-dark-2 p-4 text-sm text-light-1 ${
              value.filename ? "rounded-b-lg" : "rounded-lg"
            }`}
          >
            <code>{value.code}</code>
          </pre>
        </div>
      );
    },

    youtube: ({ value }) => {
      if (!value.url) return null;

      // Extract video ID from YouTube URL
      const getYouTubeId = (url: string) => {
        const regExp =
          /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
        const match = url.match(regExp);
        return match && match[2].length === 11 ? match[2] : null;
      };

      const videoId = getYouTubeId(value.url);

      if (!videoId) return null;

      return (
        <div className="my-8">
          <div className="relative aspect-video overflow-hidden rounded-lg">
            <iframe
              src={`https://www.youtube.com/embed/${videoId}`}
              title={value.title || "YouTube video"}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 size-full"
            />
          </div>
          {value.title && (
            <p className="mt-2 text-center text-sm text-light-3">
              {value.title}
            </p>
          )}
        </div>
      );
    },

    callout: ({ value }) => {
      const getCalloutStyles = (type: string) => {
        switch (type) {
          case "info":
            return "bg-blue-900/20 border-blue-500 text-blue-100";
          case "warning":
            return "bg-yellow-900/20 border-yellow-500 text-yellow-100";
          case "success":
            return "bg-green-900/20 border-green-500 text-green-100";
          case "error":
            return "bg-red-900/20 border-red-500 text-red-100";
          case "note":
          default:
            return "bg-gray-900/20 border-gray-500 text-gray-100";
        }
      };

      const getCalloutIcon = (type: string) => {
        switch (type) {
          case "info":
            return "ℹ️";
          case "warning":
            return "⚠️";
          case "success":
            return "✅";
          case "error":
            return "❌";
          case "note":
          default:
            return "📝";
        }
      };

      return (
        <div
          className={`my-6 rounded-r-lg border-l-4 p-4 ${getCalloutStyles(value.type || "note")}`}
        >
          <div className="flex items-start gap-3">
            <span className="mt-0.5 shrink-0 text-lg">
              {getCalloutIcon(value.type || "note")}
            </span>
            <div className="grow">
              {value.title && (
                <h4 className="mb-2 font-semibold">{value.title}</h4>
              )}
              <p className="text-sm leading-relaxed">{value.content}</p>
            </div>
          </div>
        </div>
      );
    },

    table: ({ value }) => {
      if (!value.rows || value.rows.length === 0) return null;

      return (
        <div className="my-8 overflow-x-auto">
          <table className="min-w-full border-collapse overflow-hidden rounded-lg border border-dark-3">
            {value.caption && (
              <caption className="mb-2 text-left text-sm text-light-2">
                {value.caption}
              </caption>
            )}
            <tbody>
              {value.rows.map((row: any, rowIndex: number) => (
                <tr
                  key={rowIndex}
                  className="border-b border-dark-3 last:border-b-0"
                >
                  {row.cells?.map((cell: any, cellIndex: number) => {
                    const TagName = cell.isHeader ? "th" : "td";
                    return (
                      <TagName
                        key={cellIndex}
                        className={`border-r border-dark-3 px-4 py-3 text-sm last:border-r-0 ${
                          cell.isHeader
                            ? "bg-dark-2 font-semibold text-light-1"
                            : "bg-dark-4 text-light-2"
                        }`}
                      >
                        {cell.content}
                      </TagName>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    },
  },

  marks: {
    link: ({ children, value }) => {
      const rel = value?.href?.startsWith("/")
        ? undefined
        : "noreferrer noopener";

      return (
        <a
          href={value?.href}
          rel={rel}
          target={rel ? "_blank" : undefined}
          className="text-yellow-1 underline transition-colors hover:text-primary"
        >
          {children}
        </a>
      );
    },

    internalLink: ({ children, value }) => {
      // For internal links, you'd want to use Next.js Link component
      return (
        <span className="cursor-pointer text-yellow-1 underline transition-colors hover:text-primary">
          {children}
        </span>
      );
    },
  },

  block: {
    h1: ({ children }) => (
      <h1 className="mb-6 mt-8 text-3xl font-bold text-light-1">{children}</h1>
    ),
    h2: ({ children }) => (
      <h2 className="mb-5 mt-7 text-2xl font-bold text-light-1">{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className="mb-4 mt-6 text-xl font-bold text-light-1">{children}</h3>
    ),
    h4: ({ children }) => (
      <h4 className="mb-3 mt-5 text-lg font-semibold text-light-1">
        {children}
      </h4>
    ),
    h5: ({ children }) => (
      <h5 className="mb-3 mt-4 text-base font-semibold text-light-1">
        {children}
      </h5>
    ),
    h6: ({ children }) => (
      <h6 className="mb-3 mt-4 text-sm font-semibold text-light-1">
        {children}
      </h6>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-6 rounded-r-lg border-l-4 border-yellow-1 bg-dark-4 py-2 pl-6 italic text-light-2">
        {children}
      </blockquote>
    ),
    normal: ({ children }) => (
      <p className="mb-4 leading-relaxed text-light-2">{children}</p>
    ),
  },

  list: {
    bullet: ({ children }) => (
      <ul className="mb-4 list-inside list-disc space-y-2 pl-4 text-light-2">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="mb-4 list-inside list-decimal space-y-2 pl-4 text-light-2">
        {children}
      </ol>
    ),
  },

  listItem: {
    bullet: ({ children }) => <li className="leading-relaxed">{children}</li>,
    number: ({ children }) => <li className="leading-relaxed">{children}</li>,
  },
};
