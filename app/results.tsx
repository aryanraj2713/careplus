import { useState } from "react";
import { ArrowLeft, Copy, CalendarPlus } from "lucide-react";
import type { Result } from "../lib/check";
import { guidance } from "./help";

function Reminder() {
  const [date, setDate] = useState("");
  const today = new Date();
  const min = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");
  function download() {
    const stamp =
      new Date().toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    const event = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Careplus//FSA//EN",
      "BEGIN:VEVENT",
      "UID:" + crypto.randomUUID() + "@careplus",
      "DTSTAMP:" + stamp,
      "DTSTART;VALUE=DATE:" + date.replaceAll("-", ""),
      "SUMMARY:Review dependent care FSA filing deadline",
      "END:VEVENT",
      "END:VCALENDAR",
      "",
    ].join("\r\n");
    const link = document.createElement("a");
    link.href = "data:text/calendar;charset=utf-8," + encodeURIComponent(event);
    link.download = "careplus-reminder.ics";
    link.click();
  }
  return (
    <form
      className="mt-6 border-t border-line pt-5"
      onSubmit={(e) => {
        e.preventDefault();
        download();
      }}
    >
      <label className="font-bold" htmlFor="date">
        Filing reminder
      </label>
      <p className="my-2 text-sm text-muted">
        Choose a reminder day before your plan’s filing cutoff. Import the
        downloaded event into your calendar.
      </p>
      <div className="flex flex-wrap gap-3">
        <input
          type="date"
          id="date"
          required
          min={min}
          max="9999-12-31"
          className="min-w-0 rounded-xl border border-line p-2"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <button className="action secondary">
          <CalendarPlus size={17} />
          Download event
        </button>
      </div>
    </form>
  );
}

export default function Results({
  result,
  edit,
}: {
  result: Result;
  edit: () => void;
}) {
  const { missing, uncertain } = result;
  const [draft, setDraft] = useState(result.draft);
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(draft);
      setStatus("Copied");
    } catch {
      setStatus("Select the text and copy it manually.");
    }
  }
  return (
    <div className="space-y-4">
      <button className="link text-brand" onClick={edit}>
        <ArrowLeft size={16} />
        Edit answers
      </button>
      <h2 className="text-2xl">
        {missing.length
          ? "Request a corrected receipt"
          : uncertain.length
            ? "Double-check your receipt"
            : "All five receipt details are present"}
      </h2>
      {missing.length > 0 && (
        <p>
          <strong>Missing details</strong> — {missing.join(", ")}
        </p>
      )}
      {uncertain.length > 0 && (
        <p>
          Confirm these details with your provider or plan administrator before
          filing — {uncertain.join(", ")}.
        </p>
      )}
      {missing.length > 0 && (
        <>
          <label htmlFor="draft" className="block font-bold">
            Message to your daycare
          </label>
          <textarea
            id="draft"
            className="w-full rounded-xl border border-line bg-[#fafbf9] p-4"
            rows={missing.length + 6}
            value={draft}
            onChange={(e) => {
              setDraft(e.target.value);
              setStatus("");
            }}
          />
          <button
            disabled={!draft.trim()}
            className="action primary"
            onClick={copy}
          >
            <Copy size={17} />
            Copy message
          </button>{" "}
          <span role="status">{status}</span>
        </>
      )}
      <p className="text-[15px] leading-6 text-muted">
        Based on your answers only. Confirm that care has ended, falls within
        your coverage dates and meets your plan’s requirements. Attach the
        itemized receipt in your benefits portal before the filing deadline and
        keep your confirmation. Your administrator decides approval.
      </p>
      <a
        className="link text-brand underline"
        href={guidance}
        target="_blank"
        rel="noreferrer"
      >
        See Optum’s documentation examples
      </a>
      <Reminder />
    </div>
  );
}
