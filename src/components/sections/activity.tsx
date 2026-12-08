import { ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";
import snapshot from "@/data/github-activity.snapshot.json";
import { getContributions } from "@/lib/github";
import { ActivityGrid } from "./activity-grid";
import { InkIllustration } from "./ink-illustration";

export async function Activity() {
  const login = process.env.GITHUB_USERNAME || site.githubUsername;
  const live = await getContributions(login).catch(() => null);
  const saved = login.toLowerCase() === snapshot.login.toLowerCase() ? snapshot : null;
  const data = live ?? saved;
  const through = saved ? new Intl.DateTimeFormat("en", {
    month: "short", day: "numeric", year: "numeric", timeZone: "UTC",
  }).format(new Date(`${saved.through}T00:00:00Z`)) : "";

  return <section className="student-activity student-section" id="activity" aria-labelledby="student-activity">
    <div className="wrap">
      <div className="student-section-head activity-heading">
        <h2 id="student-activity">GitHub activity<span>.</span></h2>
        <InkIllustration motif="stamp" />
      </div>
      <div className="activity-panel">
        <div className="activity-ledger-head">
          {data ? <p><strong>{data.total.toLocaleString("en-US")}</strong> <span>contributions in the past year</span></p>
            : <p>Contribution data is temporarily unavailable.</p>}
          <a className="student-text-link" href={`https://github.com/${encodeURIComponent(login)}`}>@{login} <ArrowUpRight size={16} aria-hidden /></a>
        </div>
        {data && <ActivityGrid weeks={data.weeks} total={data.total} />}
        {!live && saved && <p className="activity-snapshot mono">Public GitHub snapshot · {through}</p>}
      </div>
    </div>
  </section>;
}
