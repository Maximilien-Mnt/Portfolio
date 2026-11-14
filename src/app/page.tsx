import { Hero } from "@/components/sections/Hero";
import { TimelineTeaser } from "@/components/timeline/TimelineTeaser";
import Head from "next/head";
import { generateMetadata } from "@/lib/metadata";
import { JsonLdPerson } from "@/components/sections/JsonLdPerson";

export default function Home() {
  return (
    <>
      <Head>
        {JsonLdPerson()}
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />

        {/* eslint-disable react/no-unknown-property */}</
 <link rel="alternate" hreflang="en" href="/en" />
        <link rel="alternate" hreflang="fr" href="/fr" />
        <link rel="alternate" hreflang="de" href="/de" />
        <link rel="alternate" hreflang="x-default" href="/" />
        {/* eslint-enable react/no-unknown-property */}
      </Head>
      <Hero />
      <TimelineTeaser className="mt-8" />
    </>
  );
}

export const metadata = generateMetadata("Home", "I like problems that take a long time to solve.", { pathname: "/" });