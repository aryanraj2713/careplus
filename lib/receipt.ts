// Return evidence only for explicit fields. No match never means "missing".
const patterns = [
  /^(?:(?:provider|center name|facility)\s*[:–-]\s*[a-z]{2,}|[a-z][a-z '&.\-]{1,50}\s+(?:day\s?care|child\s?care|learning center|preschool)(?: center| inc\.?)?$)/i,
  /^(?:child|student|dependent|recipient)(?:'s)?(?: name)?\s*[:–-]\s*[a-z][a-z'.-]+\s+[a-z][a-z'.-]+/i,
  /^(?:(?:service|description|type of care)\s*[:–-]\s*(?:day\s?care|child\s?care|preschool)\b|(?:full[- ]time |part[- ]time )?(?:day\s?care|child\s?care) (?:tuition|services|fees?)\b)/i,
  /^(?:dates? of (?:care|service)|(?:care|service) dates?|care period|week of)\s*[:–-]?\s*(?:\d{1,2}[/-]\d{1,2}|\d{4}-\d\d-\d\d|(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.? +\d{1,2})\b/i,
  /^(?:amount charged|total charges?|day\s?care (?:tuition|fee)|charge for care|care charge)\s*[:–-]?\s*\$?\s*\d[\d,]*\.\d\d\b/i,
];
export function evidence(text: string) {
  const lines = text
    .split(/\r?\n/)
    .map((line) => line.trim().replace(/\s+/g, " "))
    .filter((line) => line.length <= 110);
  return patterns.map((pattern) =>
    lines.find(
      (line) =>
        pattern.test(line) &&
        !/\b(?:paid|payment|balance|refund|unknown|none|not provided)\b/i.test(
          line,
        ),
    ),
  );
}
