import { evidence } from "./receipt";

export async function scan(
  file: File,
  progress: (message: string) => void,
  signal: AbortSignal,
) {
  if (
    !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
    file.size > 12 * 1024 * 1024
  )
    throw new Error("Choose a JPG, PNG or WebP image up to 12 MB.");
  progress("Preparing receipt…");
  const image = await createImageBitmap(file).catch(() => null);
  if (!image)
    throw new Error("This image couldn’t be opened. Try a different photo.");
  const canvas = document.createElement("canvas");
  try {
    const scale = Math.min(2, 2200 / Math.max(image.width, image.height));
    canvas.width = Math.round(image.width * scale);
    canvas.height = Math.round(image.height * scale);
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
  } finally {
    image.close();
  }
  progress("Loading on-device scanner…");
  const { createWorker, OEM } = await import("tesseract.js");
  signal.throwIfAborted();
  const base = location.origin + "/ocr";
  const worker = await createWorker("eng", OEM.LSTM_ONLY, {
    workerPath: base + "/worker.min.js",
    workerBlobURL: false,
    langPath: base,
    corePath: base,
    cacheMethod: "none",
    errorHandler: () => {},
    logger: ({ status, progress: ratio }) => {
      if (status === "recognizing text")
        progress("Reading receipt… " + Math.round(ratio * 100) + "%");
    },
  });
  const stop = () => void worker.terminate();
  signal.addEventListener("abort", stop);
  try {
    signal.throwIfAborted();
    const { data } = await worker.recognize(canvas);
    return { text: data.text.trim(), matches: evidence(data.text) };
  } finally {
    signal.removeEventListener("abort", stop);
    stop();
  }
}
export type Scan = Awaited<ReturnType<typeof scan>>;
