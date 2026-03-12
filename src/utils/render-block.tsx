import Link from "next/link";

const renderBlock = (block: any) => {
  // Helper function to check if URL is external
  const isExternalLink = (url: string) => {
    if (url.startsWith("/")) {
      return false; // Relative path, internal
    }

    if (url.startsWith("mailto:") || url.startsWith("tel:")) {
      return true; // Protocol links, external
    }

    if (url.startsWith("http://") || url.startsWith("https://")) {
      // Check if it's the same domain as our app
      const appUrl = process.env.NEXT_PUBLIC_APP_URL;
      if (appUrl && url.startsWith(appUrl)) {
        return false; // Same domain, internal
      }
      return true; // Different domain, external
    }

    return false; // Default to internal
  };

  // Helper function to render individual spans with marks
  const renderSpan = (span: any, markDefs: any[] = []) => {
    let content = span.text;

    // Apply marks styling
    if (span.marks && span.marks.length > 0) {
      span.marks.forEach((mark: string) => {
        // Check if mark is a link reference
        const linkDef = markDefs.find((def) => def._key === mark);
        if (linkDef && linkDef._type === "link") {
          const isExternal = isExternalLink(linkDef.href);

          if (isExternal) {
            content = (
              <a
                key={span._key}
                href={linkDef.href}
                className="text-light-2 underline hover:text-yellow-1"
                target="_blank"
                rel="noopener noreferrer"
              >
                {content}
              </a>
            );
          } else {
            content = (
              <Link
                key={span._key}
                href={linkDef.href}
                className="text-primary underline hover:text-yellow-1"
              >
                {content}
              </Link>
            );
          }
        } else {
          // Handle other marks like bold, italic, etc.
          switch (mark) {
            case "strong":
              content = <strong key={span._key}>{content}</strong>;
              break;
            case "em":
              content = <em key={span._key}>{content}</em>;
              break;
            case "code":
              content = (
                <code key={span._key} className="rounded-sm bg-dark-1 px-1">
                  {content}
                </code>
              );
              break;
            default:
              // Handle custom marks or unknown marks
              break;
          }
        }
      });
    }

    return content;
  };

  // Render all children spans
  const renderChildren = () => {
    if (!block.children || block.children.length === 0) {
      return null;
    }

    return block.children.map((child: any) => (
      <span key={child._key}>{renderSpan(child, block.markDefs)}</span>
    ));
  };

  const content = renderChildren();

  // Apply block-level styling
  switch (block.style) {
    case "h1":
      return <h1 className="text-xl font-bold text-light-3">{content}</h1>;
    case "h2":
      return <h2 className="text-lg font-semibold text-light-3">{content}</h2>;
    case "h3":
      return (
        <h3 className="text-base font-semibold text-light-3">{content}</h3>
      );
    case "h4":
      return <h4 className="text-sm font-semibold text-light-2">{content}</h4>;
    case "blockquote":
      return (
        <blockquote className="border-l-4 border-gray-400 pl-4 italic text-inherit">
          {content}
        </blockquote>
      );
    default:
      if (block.listItem) {
        const listClass =
          block.listItem === "bullet" ? "list-disc" : "list-decimal";
        return (
          <li className={`ml-6 ${listClass} text-sm text-inherit`}>
            {content}
          </li>
        );
      }
      return <p className="text-sm text-inherit">{content}</p>;
  }
};

export default renderBlock;
