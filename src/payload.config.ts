import { mongooseAdapter } from "@payloadcms/db-mongodb";
import { seoPlugin } from "@payloadcms/plugin-seo";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import path from "path";
import { buildConfig } from "payload";
import { fileURLToPath } from "url";

import { Media } from "./collections/media";
import { Posts } from "./collections/posts";
import { Users } from "./collections/users";
import { s3Storage } from "@payloadcms/storage-s3";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  secret: process.env.PAYLOAD_SECRET || "your-secret-here",
  admin: {
    user: Users.slug,
  importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  editor: lexicalEditor({}),
  collections: [Users, Media, Posts],
  typescript: {
    outputFile: path.resolve(dirname, "src/types/payload-types.ts"),
  },
  plugins: [
    seoPlugin({
      collections: ["posts"],
      uploadsCollection: "media",
      generateTitle: ({ doc }) => `CSGOLD Blog - ${doc?.title}`,
      generateDescription: ({ doc }) => doc?.excerpt || "",
      generateURL: ({ doc }) =>
        `${process.env.NEXT_PUBLIC_APP_URL}/blog/${doc?.slug}`,
    }),
    s3Storage({
      collections: {
        media: true,

      },
      bucket: process.env.S3_BUCKET || "",
      config: {
        credentials: {
          accessKeyId: process.env.AWS_ACCESS_KEY_ID || "",
          secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || "",
        },
        region: process.env.AWS_REGION || "",
        // ... Other S3 configuration
      },
    }),
  ],
  db: mongooseAdapter({
    url: process.env.DATABASE_URI || "",
  }),
});
