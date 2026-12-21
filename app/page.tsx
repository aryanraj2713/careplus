import Checker from "./checker";
import { site, description, title } from "../lib/site";
import { guidance } from "./help";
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
      <section
        aria-labelledby="guide"
        className="mx-auto max-w-[1160px] px-5 pb-16 sm:px-9"
      >
        <h2 id="guide" className="border-t border-line pt-8 text-2xl">
          What should a dependent care FSA receipt include?
        </h2>
        <div className="mt-4 max-w-3xl space-y-4 leading-7 text-muted">
          <p>
            For a week of daycare, look for the provider’s name, your child’s
            name, a description of care, the dates of service and the amount
            charged. Check your plan for additional requirements. See{" "}
            <a href={guidance} className="text-brand underline">
              Optum’s receipt examples
            </a>
            .
          </p>
          <h3 className="text-lg text-ink">
            Can I use a daycare payment confirmation?
          </h3>
          <p>
            A payment confirmation may leave out when care took place. For
            example, a November 9 payment could cover November 2–6. If the
            service dates are missing, ask the daycare for an itemized receipt
            showing those dates.
          </p>
          <h3 className="text-lg text-ink">
            How does the receipt scanner work?
          </h3>
          <p>
            Choose a clear, upright photo of a printed English receipt. Optical
            character recognition (OCR) reads it in your browser. Compare each
            suggestion with the original, especially dates and charges. You can
            also complete the checklist manually and copy a correction request
            for your provider.
          </p>
        </div>
      </section>
    </>
  );
}
