import { site } from "@/data/site";
import { getContributions } from "@/lib/github";

export const dynamic = "force-dynamic";

export async function GET() {
  const headers = { "Cache-Control": "no-store" };
  try {
    const calendar = await getContributions(site.githubUsername);
    return Response.json({ calendar, checkedAt: new Date().toISOString() }, { headers });
  } catch {
    return Response.json({ error: "GitHub activity is temporarily unavailable." }, { status: 503, headers });
  }
}
