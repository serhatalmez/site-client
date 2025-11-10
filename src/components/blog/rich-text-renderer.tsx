/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React from "react";

interface RichTextProps {
  content: any;
  className?: string;
}

export function RichTextRenderer({ content, className = "" }: RichTextProps) {
  // Simplified renderer for Lexical editor content

  const renderNode = (node: any, index: number): React.ReactNode => {
    if (!node) return null;

    switch (node.type) {
      case "paragraph":
        return (
          <p key={index} className="mb-4">
            {node.children?.map((child: any, childIndex: number) =>
              renderNode(child, childIndex),
            )}
          </p>
        );

      case "text":
        let element = node.text;

        if (node.format & 1) {
          element = <strong>{element}</strong>;
        }
        if (node.format & 2) {
          element = <em>{element}</em>;
        }
        if (node.format & 8) {
          element = <u>{element}</u>;
        }

        return <span key={index}>{element}</span>;

      case "heading":
        const HeadingTag = `h${node.tag}` as keyof JSX.IntrinsicElements;
        return (
          <HeadingTag
            key={index}
            className={`mb-4 font-bold ${
              node.tag === "1"
                ? "text-3xl"
                : node.tag === "2"
                  ? "text-2xl"
                  : node.tag === "3"
                    ? "text-xl"
                    : "text-lg"
            }`}
          >
            {node.children?.map((child: any, childIndex: number) =>
              renderNode(child, childIndex),
            )}
          </HeadingTag>
        );

      case "list":
        const ListTag = node.listType === "number" ? "ol" : "ul";
        return (
          <ListTag
            key={index}
            className={`mb-4 ml-6 ${
              node.listType === "number" ? "list-decimal" : "list-disc"
            }`}
          >
            {node.children?.map((child: any, childIndex: number) =>
              renderNode(child, childIndex),
            )}
          </ListTag>
        );

      case "listitem":
        return (
          <li key={index} className="mb-2">
            {node.children?.map((child: any, childIndex: number) =>
              renderNode(child, childIndex),
            )}
          </li>
        );

      case "link":
        return (
          <a
            key={index}
            href={node.url}
            target={node.newTab ? "_blank" : undefined}
            rel={node.newTab ? "noopener noreferrer" : undefined}
            className="text-blue-600 underline hover:text-blue-800"
          >
            {node.children?.map((child: any, childIndex: number) =>
              renderNode(child, childIndex),
            )}
          </a>
        );

      case "quote":
        return (
          <blockquote
            key={index}
            className="my-4 border-l-4 border-gray-300 pl-4 italic text-gray-600"
          >
            {node.children?.map((child: any, childIndex: number) =>
              renderNode(child, childIndex),
            )}
          </blockquote>
        );

      case "code":
        return (
          <pre
            key={index}
            className="my-4 overflow-x-auto rounded-lg bg-gray-100 p-4"
          >
            <code>{node.children?.[0]?.text || ""}</code>
          </pre>
        );

      default:
        return (
          <div key={index}>
            {node.children?.map((child: any, childIndex: number) =>
              renderNode(child, childIndex),
            )}
          </div>
        );
    }
  };

  if (!content) {
    return <div className={className}>No content available.</div>;
  }

  // Handle different content formats
  if (typeof content === "string") {
    return (
      <div
        className={className}
        dangerouslySetInnerHTML={{ __html: content }}
      />
    );
  }

  if (Array.isArray(content)) {
    return (
      <div className={`prose prose-lg max-w-none ${className}`}>
        {content.map((node, index) => renderNode(node, index))}
      </div>
    );
  }

  if (content.root && Array.isArray(content.root.children)) {
    return (
      <div className={`prose prose-lg max-w-none ${className}`}>
        {content.root.children.map((node: any, index: number) =>
          renderNode(node, index),
        )}
      </div>
    );
  }

  // Fallback
  return (
    <div className={`prose prose-lg max-w-none ${className}`}>
      <p>Content format not supported</p>
    </div>
  );
}
