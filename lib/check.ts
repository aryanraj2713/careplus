export const fields = [
  [
    "Provider name",
    "The name of the daycare center.",
    "the daycare center’s name",
  ],
  [
    "Child’s name",
    "Your child’s name, not just the payer’s.",
    "my child’s name",
  ],
  [
    "Type of care",
    "A description such as “daycare” or “child care.”",
    "a description of the care provided",
  ],
  [
    "Dates of care",
    "The days care was provided, not the payment date.",
    "the dates care was provided",
  ],
  [
    "Amount charged",
    "The charge for care, not just the amount paid.",
    "the amount charged for daycare",
  ],
] as const;

export const choices = ["Yes", "No", "Unsure"] as const;
export type Answer = (typeof choices)[number];

export function check(input: unknown) {
  if (
    !Array.isArray(input) ||
    input.length !== fields.length ||
    !input.every((value) => choices.includes(value))
  )
    return null;
  const missing = fields.filter((_, i) => input[i] === "No");
  const uncertain = fields.filter((_, i) => input[i] === "Unsure");
  return {
    missing: missing.map((field) => field[0]),
    uncertain: uncertain.map((field) => field[0]),
    draft: missing.length
      ? [
          "Hi, could you please send me an updated, itemized daycare receipt for my dependent care FSA claim? Please include the following details:",
          "",
          ...missing.map((field) => "• " + field[2]),
          "",
          "Thank you!",
        ].join("\n")
      : "",
  };
}
export type Result = NonNullable<ReturnType<typeof check>>;
