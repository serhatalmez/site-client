import { PortableTextComponents } from "@portabletext/react";
import Image from "next/image";
import { urlForImage } from "@/lib/sanity/image";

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
              className="w-full h-auto"
              sizes="(max-width: 800px) 100vw, 800px"
            />
          </div>
          {value.caption && (
            <p className="text-center text-sm text-light-3 mt-2">
              {value.caption}
            </p>
          )}
          {value.attribution && (
            <p className="text-center text-xs text-light-4 mt-1">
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
            <div className="bg-dark-3 px-4 py-2 text-sm text-light-2 border-b border-dark-2 rounded-t-lg">
              {value.filename}
            </div>
          )}
          <pre
            className={`overflow-x-auto p-4 bg-dark-2 text-light-1 text-sm ${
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
              className="absolute inset-0 w-full h-full"
            />
          </div>
          {value.title && (
            <p className="text-center text-sm text-light-3 mt-2">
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
          className={`my-6 p-4 border-l-4 rounded-r-lg ${getCalloutStyles(value.type || "note")}`}
        >
          <div className="flex items-start gap-3">
            <span className="text-lg flex-shrink-0 mt-0.5">
              {getCalloutIcon(value.type || "note")}
            </span>
            <div className="flex-grow">
              {value.title && (
                <h4 className="font-semibold mb-2">{value.title}</h4>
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
          <table className="min-w-full border-collapse border border-dark-3 rounded-lg overflow-hidden">
            {value.caption && (
              <caption className="text-light-2 text-sm mb-2 text-left">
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
                        className={`border-r border-dark-3 last:border-r-0 px-4 py-3 text-sm ${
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
          className="text-yellow-1 hover:text-yellow-2 underline transition-colors"
        >
          {children}
        </a>
      );
    },

    internalLink: ({ children, value }) => {
      // For internal links, you'd want to use Next.js Link component
      return (
        <span className="text-yellow-1 hover:text-yellow-2 underline cursor-pointer transition-colors">
          {children}
        </span>
      );
    },
  },

  block: {
    h1: ({ children }) => (
      <h1 className="text-3xl font-bold text-light-1 mb-6 mt-8">{children}</h1>
    ),
    h2: ({ children }) => (
      <h2 className="text-2xl font-bold text-light-1 mb-5 mt-7">{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-xl font-bold text-light-1 mb-4 mt-6">{children}</h3>
    ),
    h4: ({ children }) => (
      <h4 className="text-lg font-semibold text-light-1 mb-3 mt-5">
        {children}
      </h4>
    ),
    h5: ({ children }) => (
      <h5 className="text-base font-semibold text-light-1 mb-3 mt-4">
        {children}
      </h5>
    ),
    h6: ({ children }) => (
      <h6 className="text-sm font-semibold text-light-1 mb-3 mt-4">
        {children}
      </h6>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-yellow-1 pl-6 py-2 my-6 italic text-light-2 bg-dark-4 rounded-r-lg">
        {children}
      </blockquote>
    ),
    normal: ({ children }) => (
      <p className="mb-4 leading-relaxed text-light-2">{children}</p>
    ),
  },

  list: {
    bullet: ({ children }) => (
      <ul className="list-disc list-inside mb-4 space-y-2 text-light-2 pl-4">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="list-decimal list-inside mb-4 space-y-2 text-light-2 pl-4">
        {children}
      </ol>
    ),
  },

  listItem: {
    bullet: ({ children }) => <li className="leading-relaxed">{children}</li>,
    number: ({ children }) => <li className="leading-relaxed">{children}</li>,
  },
};
