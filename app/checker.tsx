"use client";

import { useState, useRef } from "react";
import {
  Building2,
  UserRound,
  Blocks,
  CalendarDays,
  CircleDollarSign,
  RotateCcw,
  ArrowRight,
  Clock3,
} from "lucide-react";
import { fields, type Answer, type Result } from "../lib/check";
import { Detail } from "./ui";
import { Help, Sidebar } from "./help";
import { Scanner } from "./scanner";
import type { Scan } from "../lib/scan";
import Results from "./results";

const icons = [Building2, UserRound, Blocks, CalendarDays, CircleDollarSign];
export default function Page() {
  const [answers, setAnswers] = useState<Record<number, Answer>>({});
  const [result, setResult] = useState<Result | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const panel = useRef<HTMLDivElement>(null);
  const [receipt, setReceipt] = useState<Scan | null>(null);
  const [scanning, setScanning] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const count = Object.keys(answers).length;
  function switchPanel(next: Result | null) {
    setResult(next);
    setError("");
    requestAnimationFrame(() => panel.current?.focus());
  }
  async function review() {
    if (count !== fields.length) {
      setError("Choose Yes, No or Unsure for each detail to continue.");
      panel.current
        ?.querySelector<HTMLElement>(
          '[role="radiogroup"]:not(:has([aria-checked="true"])) button',
        )
        ?.focus();
      return;
    }
    if (receipt && !confirmed) {
      setError(
        "Confirm that you compared the answers with your original receipt.",
      );
      return;
    }
    setPending(true);
    try {
      const response = await fetch("/api/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields.map((_, i) => answers[i])),
      });
      if (!response.ok) throw Error();
      switchPanel(await response.json());
    } catch {
      setError("We couldn’t check your answers. Please try again.");
    } finally {
      setPending(false);
    }
  }
  return (
    <>
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex h-18 max-w-[1160px] items-center justify-between px-5 sm:px-9">
          <div className="flex items-center gap-2 font-display text-[24px] font-extrabold tracking-[-.055em] text-[#104f40]">
            <svg width="34" height="34" viewBox="0 0 36 36" aria-hidden="true">
              <rect width="36" height="36" rx="12" fill="#11644e" />
              <path
                d="M18 27C15 24 7 19 7 13.8A5.9 5.9 0 0 1 18 11a5.9 5.9 0 0 1 11 2.8C29 19 21 24 18 27"
                fill="#b7efcc"
              />
              <path
                d="M18 13v8m-4-4h8"
                stroke="#11644e"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
            Careplus
          </div>
          <Help />
        </div>
      </header>
      <main
        id="checker"
        className="mx-auto max-w-[1160px] px-5 pt-8 pb-14 sm:px-9 sm:pt-11"
      >
        <div className="mb-3 flex items-center gap-3 text-[13px] font-semibold">
          <span className="rounded-full bg-[#e0f2e8] px-3 py-1 text-brand">
            Dependent care FSA
          </span>
          <span className="flex items-center gap-1.5 text-muted">
            <Clock3 size={15} />2 min check
          </span>
        </div>
        <h1 className="text-[clamp(2rem,4vw,2.75rem)] leading-tight">
          Daycare receipt check
        </h1>
        <p className="mt-2 mb-7 text-[16px] text-muted sm:text-[17px]">
          Catch missing details before you submit your claim.{" "}
          <a
            href="#guide"
            className="link text-brand underline underline-offset-4 lg:hidden"
          >
            Receipt guide and examples
          </a>
        </p>
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,2.16fr)_minmax(315px,1fr)] lg:gap-7">
          <div
            ref={panel}
            tabIndex={-1}
            className="card min-w-0 px-5 py-6 focus:outline-none sm:px-8 sm:py-7"
          >
            {result ? (
              <Results result={result} edit={() => switchPanel(null)} />
            ) : (
              <>
                {receipt ? (
                  <div className="mb-5 rounded-xl bg-[#f2faf5] p-4">
                    <p role="status" className="font-bold">
                      {receipt.matches.filter(Boolean).length} of 5 details
                      suggested
                    </p>
                    <p className="my-1 text-sm text-muted">
                      {receipt.matches.some(Boolean)
                        ? "AI-based OCR can misread names, dates and charges. Check every suggestion against your receipt and fill in any blanks."
                        : "No details recognized. Start over with a sharper, closer photo or complete the checklist manually."}
                    </p>
                    <details>
                      <summary className="cursor-pointer text-sm font-semibold text-brand">
                        View scanned text
                      </summary>
                      <pre className="mt-2 max-h-48 overflow-auto text-sm whitespace-pre-wrap break-all">
                        {receipt.text}
                      </pre>
                    </details>
                  </div>
                ) : (
                  !count && (
                    <Scanner
                      busy={setScanning}
                      onScan={(value) => {
                        setReceipt(value);
                        setAnswers(
                          Object.fromEntries(
                            value.matches.flatMap((line, i) =>
                              line ? [[i, "Yes"]] : [],
                            ),
                          ),
                        );
                        setError("");
                      }}
                    />
                  )
                )}
                <div className="flex items-center justify-between gap-2 max-[400px]:flex-col max-[400px]:items-start">
                  <h2 className="text-[21px] sm:text-[23px]">
                    Receipt details
                  </h2>
                  <span
                    aria-live="polite"
                    className="text-sm font-semibold text-brand"
                  >
                    {count} of {fields.length} checked
                  </span>
                </div>
                <div className="mt-4 mb-1 flex gap-1.5" aria-hidden="true">
                  {fields.map(([name], i) => (
                    <div
                      key={name}
                      className={
                        "h-1.5 grow rounded-full " +
                        (i < count ? "bg-brand" : "bg-[#e9eeeb]")
                      }
                    />
                  ))}
                </div>
                <fieldset
                  disabled={pending || scanning}
                  className="min-w-0 divide-y divide-line"
                >
                  <legend className="sr-only">
                    Does your receipt show each of these details?
                  </legend>
                  {fields.map(([label, hint], i) => (
                    <Detail
                      key={label}
                      icon={icons[i]}
                      label={label}
                      hint={hint}
                      evidence={receipt?.matches[i]}
                      value={answers[i]}
                      onChange={(value) => {
                        setAnswers({ ...answers, [i]: value });
                        setError("");
                      }}
                    />
                  ))}
                </fieldset>
                {receipt && (
                  <label className="mb-4 flex items-start gap-2 text-sm font-semibold">
                    <input
                      className="mt-0.5 size-4 shrink-0 accent-brand"
                      type="checkbox"
                      checked={confirmed}
                      onChange={(e) => {
                        setConfirmed(e.target.checked);
                        setError("");
                      }}
                    />
                    I compared these answers with my original receipt.
                  </label>
                )}
                {error && (
                  <p role="alert" className="mb-3 text-sm text-red-800">
                    {error}
                  </p>
                )}
                <div className="flex items-center justify-between gap-2 border-t border-line pt-5 max-[400px]:flex-col-reverse max-[400px]:gap-4">
                  <button
                    disabled={(!count && !receipt) || pending}
                    className="link text-muted disabled:no-underline"
                    onClick={() => {
                      setAnswers({});
                      setReceipt(null);
                      setConfirmed(false);
                      setError("");
                    }}
                  >
                    <RotateCcw size={16} />
                    Start over
                  </button>
                  <button
                    disabled={pending || scanning}
                    className="action primary max-sm:px-4 max-[400px]:w-full"
                    onClick={review}
                  >
                    {pending ? "Checking…" : "Review results"}
                    <ArrowRight size={18} />
                  </button>
                </div>
              </>
            )}
          </div>
          <Sidebar />
        </div>
      </main>
    </>
  );
}
