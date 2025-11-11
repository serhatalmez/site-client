import type { CollectionConfig } from "payload";

export const Media: CollectionConfig = {
  slug: "media",
  upload: {
    adminThumbnail: "thumbnail",
    mimeTypes: ["image/*", "video/*", "audio/*"],
  },
  fields: [
    {
      name: "alt",
      type: "text",
      label: "Alt Text",
      required: true,
    },
    {
      name: "caption",
      type: "text",
      label: "Caption",
    },
    {
      name: "credit",
      type: "text",
      label: "Photo Credit",
    },
  ],
};
