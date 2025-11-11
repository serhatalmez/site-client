import type { CollectionConfig } from "payload";

export const Users: CollectionConfig = {
  slug: "users",
  auth: true,
  admin: {
    useAsTitle: "email",
  },
  fields: [
    {
      name: "firstName",
      type: "text",
      label: "First Name",
    },
    {
      name: "lastName",
      type: "text",
      label: "Last Name",
    },
    {
      name: "role",
      type: "select",
      options: [
        {
          label: "Admin",
          value: "admin",
        },
        {
          label: "Author",
          value: "author",
        },
        {
          label: "Editor",
          value: "editor",
        },
      ],
      defaultValue: "author",
      required: true,
    },
    {
      name: "bio",
      type: "textarea",
      label: "Biography",
    },
    {
      name: "avatar",
      type: "upload",
      relationTo: "media",
      label: "Profile Picture",
    },
  ],
};
