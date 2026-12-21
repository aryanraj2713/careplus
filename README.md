# Careplus

A guided dependent care FSA receipt checker for one child and a week of daycare. The application opens directly on the checklist.

## Local development

Use a recent Node.js 22.18+ or 24+ release and the pnpm version pinned in package.json.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:3000. No environment variables, database or cloud accounts are required.

## Implementation

The Next.js App Router serves the Tailwind UI and a stateless POST /api/check route. The client sends a JSON array of five Yes, No or Unsure answers in the order defined in lib/check.ts. Missing answers generate a provider request. Uncertain answers are listed separately. The draft, edits, and optional calendar reminder stay in the tab. Closing or refreshing clears the check.

The HLD describes a proposed plan-specific pilot. This implementation uses a general receipt checklist based on Optum guidance. It does not verify plan terms, calculate eligibility, infer a filing deadline or submit claims. The parent picks the calendar date and imports the event manually.

## Verification

Run pnpm test, pnpm typecheck and pnpm build. Use pnpm outdated and pnpm audit to review dependency updates.

## Receipt scanning

The optional English scanner uses Tesseract.js in a browser worker. The pnpm dev and build hooks copy the worker, WebAssembly variants and English model into public/ocr. Serve those files alongside the site. The scanner loads them from the same origin only after image selection. The server receives no image, OCR text or field values. Start over clears the scan.

The matching rules suggest presence only. Parents must review the original and confirm the suggestions. JPEG, PNG and WebP images up to 12 MB are supported. Use clear, upright printed receipts. Handwriting, PDFs and multi-page documents are outside this pilot.

To run the synthetic OCR benchmark with Chrome installed, run pnpm build, then pnpm start -p 3099 and run pnpm test:ocr in another terminal. The test renders six receipts under three image conditions. It separately counts exact text lines, fields detected and false positives. These examples do not estimate performance on real receipts.

## Search indexing

Vercel builds use VERCEL_PROJECT_PRODUCTION_URL by default. Set SITE_URL to override it with the public HTTPS origin. It drives the canonical URL, sitemap and robots sitemap reference. Local builds omit the canonical and advertise no sitemap entries. Check /robots.txt and /sitemap.xml after deployment. The public page renders the guide and application schema in the initial HTML. Receipt results have no public URL.
