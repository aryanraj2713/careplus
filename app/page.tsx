import Checker from "./checker";
import { site, description, title } from "../lib/site";
import { ReceiptGuide } from "./receipt-guide";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title,
  description,
  alternates: site ? { canonical: site } : undefined,
  openGraph: {
    title,
    description,
    type: "website",
    url: site,
    siteName: "Careplus",
  },
  twitter: { card: "summary", title, description },
};
const schema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Careplus Dependent Care FSA Receipt Checker",
  description,
  url: site,
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  inLanguage: "en-US",
};
export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <Checker />
      <ReceiptGuide />
    </>
  );
}
