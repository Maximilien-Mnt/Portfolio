/** @type {import('next-intl/config').NextIntlConfig} */
import nextIntl from "next-intl";

export default nextIntl({
  // The default locale used when no locale is specified
  defaultLocale: "en",

  // List of locales supported
  locales: ["en", "fr", "de"],

  // Base path for locale messages (default: "./src/intl")
  // localePrefix: "always", // recommended: optional but helps with SEO

  // File extensions for message files
  fileExtensions: [".json"],

  // Enable logging in development
  // logging: true,
});