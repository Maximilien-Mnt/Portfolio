/** @type {import('next-i18next').INextI18NextConfig} */
const nextI18NextConfig = {
  i18n: {
    locales: ["en", "fr", "de"],
    defaultLocale: "en",
    localeDetection: false,
  },
  // Enable static generation for each locale
  // The domain option is optional and can be used if you want to serve different locales on different domains
  // domain: "yourdomain.com",
  // The default locale is used when no locale is specified in the URL
  // defaultLocale: "en",
  // Optional: you can configure a parameter name for locale detection in the query string
  // localePath: "/:locale",
};

export default nextI18NextConfig;