import { ArrowUp, CircleCheck, CircleAlert } from "lucide-react";
import { fields } from "../lib/check";

type Example = {
  title: string;
  provider: string;
  rows: [string, string][];
  note: string;
};

const weekly: Example = {
  title: "One week of daycare",
  provider: "Maple Daycare Center",
  rows: [
    ["Child", "Sam Lee"],
    ["Service", "Daycare tuition"],
    ["Dates of care", "Nov 2–6, 2026"],
    ["Amount charged", "$320.00"],
    ["Payment date", "Nov 9, 2026"],
  ],
  note: "Sam received care November 2–6. The receipt lists those days separately from the November 9 payment.",
};
const complete: Example[] = [
  weekly,
  {
    title: "Two weeks, listed separately",
    provider: "Willow Child Care",
    rows: [
      ["Child", "Mia Chen"],
      ["Service", "After-school care"],
      ["Nov 2–6, 2026", "$140.00"],
      ["Nov 9–13, 2026", "$160.00"],
      ["Total charged", "$300.00"],
    ],
    note: "Each week has its own dates and charge. For a seven-week claim, ask for seven weekly entries.",
  },
];
const incomplete: Example[] = [
  {
    title: "Only a payment date",
    provider: "Maple Daycare Center",
    rows: [
      ["Child", "Sam Lee"],
      ["Service", "Daycare tuition"],
      ["Payment date", "Nov 9, 2026"],
      ["Amount charged", "$320.00"],
    ],
    note: "Ask Maple to add the days Sam attended. The payment date alone can’t establish when care took place.",
  },
  {
    title: "Payment confirmation only",
    provider: "Willow Child Care",
    rows: [
      ["Child", "Mia Chen"],
      ["Payment date", "Nov 16, 2026"],
      ["Amount paid", "$250.00"],
    ],
    note: "Ask for the type of care, service dates and charge for care. A $250 payment could be only part of a $300 bill.",
  },
  {
    title: "Unsigned third-party record",
    provider: "Payment service record",
    rows: [
      ["Paid to", "Oak Daycare"],
      ["Account holder", "Alex Roy"],
      ["Service", "Daycare tuition"],
      ["Amount charged", "$280.00"],
    ],
    note: "Request a signed receipt from Oak showing the child’s name, dates of care and provider tax ID. Alex’s name alone only identifies the account holder.",
  },
];
export function SampleReceipt({ example = weekly }: { example?: Example }) {
  return (
    <div className="rounded-xl border border-dashed border-[#cbd4cd] bg-white p-4 shadow-[0_3px_0_#122f2706]">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <strong className="tracking-tight">{example.provider}</strong>
        <span className="rounded bg-[#f0ecfc] px-2 py-1 text-[10px] font-bold tracking-widest text-[#514080] uppercase">
          Sample
        </span>
      </div>
      <dl className="text-sm tabular-nums">
        {example.rows.map(([key, value]) => (
          <div
            key={key}
            className="flex flex-wrap justify-between gap-x-2 border-t border-line py-2"
          >
            <dt className="text-muted">{key}</dt>
            <dd className="font-semibold">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
function Examples({
  items,
  needsFix = false,
}: {
  items: Example[];
  needsFix?: boolean;
}) {
  const Icon = needsFix ? CircleAlert : CircleCheck;
  return (
    <div
      className={
        needsFix ? "grid gap-4 lg:grid-cols-3" : "grid gap-4 md:grid-cols-2"
      }
    >
      {items.map((example) => (
        <article
          key={example.title}
          className={
            "rounded-2xl p-4 sm:p-5 " +
            (needsFix ? "bg-[#fff1e4]" : "bg-[#e8f4ec]")
          }
        >
          <h4 className="mb-4 flex items-center gap-2 font-display text-lg font-extrabold tracking-tight">
            <Icon
              size={20}
              className={needsFix ? "text-[#984308]" : "text-brand"}
            />
            {example.title}
          </h4>
          <SampleReceipt example={example} />
          <p className="mt-4 text-[15px] leading-6">
            {needsFix && <strong>How to fix it. </strong>}
            {example.note}
          </p>
        </article>
      ))}
    </div>
  );
}
export function ReceiptGuide() {
  return (
    <section
      id="guide"
      aria-labelledby="guide-title"
      className="mx-auto max-w-[1160px] scroll-mt-5 px-5 pb-16 sm:px-9"
    >
      <h2
        id="guide-title"
        className="border-t border-line pt-8 text-2xl sm:text-3xl"
      >
        What should a dependent care FSA receipt include?
      </h2>
      <p className="mt-3 max-w-3xl leading-7 text-muted">
        Before filing a dependent care FSA (DCFSA) claim, check the receipt for
        these five details. Optum also asks for extra documentation in the cases
        below. Your plan administrator makes the approval decision.
      </p>
      <ol className="my-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {fields.map(([name, hint], i) => (
          <li key={name} className="flex gap-3 lg:block">
            <span className="mb-2 grid size-7 shrink-0 place-items-center rounded-full bg-[#e0f2e8] text-sm font-bold text-brand">
              {i + 1}
            </span>
            <div>
              <strong>{name}</strong>
              <p className="mt-1 text-sm leading-5 text-muted">{hint}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="card grid gap-5 p-5 md:grid-cols-2">
        <div>
          <h3 className="text-lg">Does the receipt cover several weeks?</h3>
          <p className="mt-1 text-[15px] leading-6 text-muted">
            Optum asks for a breakdown for every week. Check each week’s dates
            and charges individually, even if you paid in one installment.
          </p>
        </div>
        <div>
          <h3 className="text-lg">Is it a third-party receipt?</h3>
          <p className="mt-1 text-[15px] leading-6 text-muted">
            Optum requires the provider’s signature and either their Social
            Security number (SSN) or tax identification number (TIN). Use your
            plan’s secure submission process. Keep tax IDs out of Careplus and
            email.
          </p>
        </div>
      </div>
      <div id="samples" className="scroll-mt-5 pt-9">
        <h2 className="text-2xl sm:text-3xl">Sample daycare receipts</h2>
        <p className="mt-2 text-muted">
          These fictional examples are for comparison only. Submit the document
          issued by your provider.
        </p>
        <h3 className="mt-6 mb-3 text-xl">Receipts with all five details</h3>
        <Examples items={complete} />
        <h3 className="mt-8 mb-3 text-xl">
          Receipts that could lead to a denial
        </h3>
        <Examples items={incomplete} needsFix />
      </div>
      <h3 className="mt-8 text-lg">How does the receipt scanner work?</h3>
      <p className="mt-2 max-w-3xl leading-7 text-muted">
        Choose a clear, upright photo of a printed English receipt for one child
        and one week of care. The scanner uses AI-based optical character
        recognition (OCR) in your browser. It can make mistakes, so check each
        suggestion against the original. The scanner doesn’t verify weekly
        breakdowns, tax IDs or signatures.
      </p>
      <div className="mt-6 flex flex-wrap justify-between gap-4 border-t border-line pt-5">
        <a
          href="https://www.optum.com/en/financial-services/learn/claims-resource-center/get-your-dcfsa-claim-approved.html"
          className="link text-brand underline"
          target="_blank"
          rel="noreferrer"
        >
          Source — Optum’s DCFSA documentation guide
        </a>
        <a className="link text-brand" href="#checker">
          <ArrowUp size={16} />
          Back to receipt checker
        </a>
      </div>
    </section>
  );
}
