import React from "react";

interface VerifierDescriptionProps {
  description: string;
  iframe: string;
}

const VerifierDescription = React.memo(
  ({ description, iframe }: VerifierDescriptionProps) => {
    const markup = React.useMemo(
      () => ({
        description: { __html: description },
        iframe: { __html: iframe },
      }),
      [description, iframe],
    );

    return (
      <div className="flex w-full flex-col gap-4 rounded bg-dark-secondary p-6 shadow-dark-secondary-box">
        <div className="flex min-h-[70vh] flex-col gap-4 lg:flex-row">
          <div
            className="h-1/2 w-full text-foreground lg:h-full lg:w-1/2"
            dangerouslySetInnerHTML={markup.description}
          />
          <div
            className="iframe-container h-1/2 w-full lg:h-[70vh] lg:w-1/2"
            dangerouslySetInnerHTML={markup.iframe}
          />
        </div>
      </div>
    );
  },
);

VerifierDescription.displayName = "VerifierDescription";

export { VerifierDescription };
