import { Trans } from "@lingui/react/macro";

import { PageSettings } from "@/features/sanity/types/sanity";
import { i18n } from "@lingui/core";

const PageDescription = ({
  data,
}: {
  data: PageSettings["pageDescription"];
}) => {
  if (!data || !data.descriptionTitle || !data.descriptionContentList) {
    return null;
  }
  console.log("PageDescription data:", data);

  return (
    <div className="relative bg-dark-5">
      <input type="checkbox" id="expand-toggle" className="peer hidden" />

      <div className="max-h-[200px] overflow-hidden transition-all duration-300 ease-in-out peer-checked:max-h-none">
        <div className="container mx-auto">
          <h1 className="mb-4 text-xl font-bold text-light-1">
            {data.descriptionTitle}
          </h1>
          <div className="grid grid-cols-2 gap-6 p-6">
            <div></div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full z-10 pb-3 peer-checked:relative peer-checked:pb-6">
        <div
          className="absolute bottom-0 left-0 h-60 w-full pointer-events-none transition-opacity duration-300 ease-in-out peer-checked:opacity-0"
          style={{
            background: "linear-gradient(transparent, rgb(15, 15, 15))",
          }}
        />
        <div className="relative z-10 flex justify-center px-6">
          <label
            htmlFor="expand-toggle"
            className="cursor-pointer inline-flex h-10 items-center justify-center rounded-md px-4 py-2 text-sm font-medium ring-offset-background transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
          >
            <span className="peer-checked:hidden">
              {i18n._({
                id: "info_more.show_more",
                message: "Show More",
              })}
            </span>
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
