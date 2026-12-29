import { site } from "@/data/site";
import snapshot from "@/data/github-activity.snapshot.json";
import { getContributions } from "@/lib/github";
import { ActivityPanel } from "./activity-panel";
import { InkIllustration } from "./ink-illustration";

export async function Activity() {
  const login = site.githubUsername;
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
        <ActivityPanel login={login} initial={data} snapshotThrough={live ? undefined : through} />
      </div>
    </div>
  </section>;
}
