import { check } from "../../../lib/check";

export async function POST(request: Request) {
  const input = await request.json().catch(() => null);
  const result = check(input);
  return Response.json(
    result ?? { error: "Choose one answer for each receipt detail." },
    {
      status: result ? 200 : 400,
      headers: { "Cache-Control": "no-store" },
    },
  );
}
