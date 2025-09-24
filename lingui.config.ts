import type { LinguiConfig } from "@lingui/conf";

const linguiConfig: LinguiConfig = {
  catalogs: [
    {
      path: "<rootDir>/src/locales/{locale}",
      include: ["<rootDir>/src"],
    },
  ],
  compileNamespace: "cjs",
  fallbackLocales: {
    default: "en",
  },
  format: "po",
  formatOptions: {
    lineNumbers: false,
  },
  locales: ["en", "pt"],
  orderBy: "messageId",
  rootDir: ".",
  runtimeConfigModule: ["@lingui/core", "i18n"],
  sourceLocale: "en",
};

export default linguiConfig;
