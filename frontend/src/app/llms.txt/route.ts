import { buildLlmsTxt } from "@/lib/llms-txt";
import { getPricingFacts } from "@/lib/server-pricing";

// Regenerated at most hourly, like the pricing snapshot it reads.
export const revalidate = 3600;

export async function GET() {
  return new Response(buildLlmsTxt(await getPricingFacts()), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
