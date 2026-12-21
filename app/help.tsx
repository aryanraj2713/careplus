import Image from "next/image";
import { CircleHelp, FileText, ShieldCheck, ArrowUpRight } from "lucide-react";
import { Modal } from "./ui";

export const guidance =
  "https://www.optum.com/en/financial-services/learn/claims-resource-center/get-your-dcfsa-claim-approved.html";

export function Help() {
  return (
    <Modal
      title="How it works"
      description="Use a daycare-issued receipt for one child and one week of care."
      trigger={
        <button className="link">
          <CircleHelp size={18} />
          How it works
        </button>
      }
    >
      <ol className="list-decimal space-y-4 pl-5 text-[15px]">
        <li>
          Check each detail against the receipt. Choose No if it’s missing or
          Unsure if the wording is unclear.
        </li>
        <li>
          Review the results. Copy and send the suggested message to your
          daycare if you need a corrected receipt.
        </li>
        <li>
          Verify coverage and filing dates with your benefits administrator.
          Submit the provider’s receipt through your plan’s portal.
        </li>
      </ol>
      <p className="my-5 text-sm text-muted">
        For multiple weeks, mixed fees, third-party receipts, or other types of
        care, ask your plan about additional documentation.
      </p>
      <a
        className="link text-brand"
        href={guidance}
        target="_blank"
        rel="noreferrer"
      >
        Optum receipt guidelines <ArrowUpRight size={16} />
      </a>
    </Modal>
  );
}

export function Sidebar() {
  return (
    <aside className="space-y-6">
      <section className="rounded-[22px] bg-[#f0ecfc] px-6 pt-6 pb-7 text-center text-[#30284c]">
        <Image
          src="/receipt.svg"
          alt=""
          width={252}
          height={146}
          className="mx-auto mb-4"
        />
        <h2 className="text-[21px]">Have your receipt handy?</h2>
        <p className="mx-auto mt-2 max-w-65 text-[15px] leading-6 text-[#5f5873]">
          Compare each detail with what’s printed on your daycare receipt.
        </p>
        <Modal
          title="Sample receipt"
          description="An example with all five details. For illustration only."
          trigger={
            <button className="action mt-5 border border-[#dcd4ee] bg-white text-[#514080] hover:bg-[#fbfaff]">
              <FileText size={18} />
              View sample receipt
            </button>
          }
        >
          <div className="rounded-xl border border-dashed border-[#b7a8d8] bg-[#faf8ff] p-5">
            <h3 className="mb-4 text-lg">Maple Daycare Center</h3>
            {Object.entries({
              Child: "Sam Lee",
              Service: "Daycare tuition",
              "Dates of care": "Nov 2–6, 2026",
              "Amount charged": "$320.00",
              "Payment date": "Nov 9, 2026",
            }).map(([name, value]) => (
              <div
                className="flex flex-wrap justify-between gap-1 border-t border-line py-3 text-sm"
                key={name}
              >
                <span>{name}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        </Modal>
      </section>
      <div className="flex gap-3 px-3">
        <ShieldCheck className="mt-0.5 text-brand" size={21} />
        <div>
          <h3 className="text-[15px] tracking-tight">
            Your privacy comes first
          </h3>
          <p className="mt-1 text-sm leading-[1.6] text-muted">
            Photos and scanned text stay in this tab. Only your five answers go
            to the checker, which doesn’t save them.
          </p>
        </div>
      </div>
    </aside>
  );
}
