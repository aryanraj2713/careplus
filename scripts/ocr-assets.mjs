import { copyFileSync, mkdirSync, readdirSync } from "node:fs";
const dest = "public/ocr";
mkdirSync(dest, { recursive: true });
function copy(path) {
  copyFileSync("node_modules/" + path, dest + "/" + path.split("/").pop());
}
copy("tesseract.js/dist/worker.min.js");
copy("@tesseract.js-data/eng/4.0.0_best_int/eng.traineddata.gz");
for (const file of readdirSync("node_modules/tesseract.js-core")) {
  if (file.endsWith("-lstm.wasm.js")) copy("tesseract.js-core/" + file);
}
