import { useEffect, useRef, useState } from "react";
import { ScanLine, LoaderCircle } from "lucide-react";
import { scan, type Scan } from "../lib/scan";

export function Scanner({
  onScan,
  busy,
}: {
  onScan: (value: Scan) => void;
  busy: (value: boolean) => void;
}) {
  const picker = useRef<HTMLInputElement>(null);
  const active = useRef<AbortController | null>(null);
  const [progress, setProgress] = useState("");
  const [error, setError] = useState("");
  useEffect(() => () => active.current?.abort(), []);
  function cancel(message = "") {
    active.current?.abort();
    setProgress("");
    busy(false);
    setError(message);
  }
  async function read(file: File) {
    const controller = new AbortController();
    active.current = controller;
    const timer = setTimeout(
      () =>
        !controller.signal.aborted &&
        cancel("Scan timed out. Try a smaller photo or check manually."),
      60000,
    );
    setError("");
    busy(true);
    try {
      const value = await scan(
        file,
        (message) => {
          if (!controller.signal.aborted) setProgress(message);
        },
        controller.signal,
      );
      if (controller.signal.aborted) return;
      if (!value.text)
        setError(
          "No readable text found. Try a sharper photo or check manually.",
        );
      else onScan(value);
    } catch (e) {
      if (!controller.signal.aborted)
        setError(
          e instanceof Error && /^(Choose a JPG|This image)/.test(e.message)
            ? e.message
            : "Scan failed. Try a clear image or check manually.",
        );
    } finally {
      clearTimeout(timer);
      if (!controller.signal.aborted) {
        setProgress("");
        busy(false);
      }
    }
  }
  return (
    <div className="mb-6 rounded-2xl border border-dashed border-[#a1cbb8] bg-[#f2faf5] p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div aria-live="polite">
          <p className="font-bold">{progress || "Scan a receipt photo"}</p>
          <p className="mt-1 text-sm text-muted">
            On this device · JPG, PNG or WebP · 12 MB max
          </p>
        </div>
        <input
          className="hidden"
          type="file"
          aria-label="Receipt image"
          ref={picker}
          accept="image/jpeg,image/png,image/webp"
          onChange={(e) => {
            const file = e.target.files?.[0];
            e.target.value = "";
            if (file) void read(file);
          }}
        />
        {progress ? (
          <button className="action secondary" onClick={() => cancel()}>
            <LoaderCircle className="animate-spin" size={18} />
            Cancel
          </button>
        ) : (
          <button
            className="action primary"
            aria-describedby="scan-notice"
            onClick={() => picker.current?.click()}
          >
            <ScanLine size={18} />
            Scan receipt
          </button>
        )}
      </div>
      <p className="mt-3 text-sm text-muted" id="scan-notice">
        This scanner uses AI-based OCR and can make mistakes. Check all
        suggested details against your receipt.
      </p>
      {error && (
        <p className="mt-2 text-sm text-red-800" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
