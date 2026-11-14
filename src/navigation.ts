import createIntlRoute from "next-intl/route";

export const routing = createIntlRoute({
  // The default locale used when no locale is specified
  defaultLocale: "en",

  // List of locales supported
  locales: ["en", "fr", "de"],
});