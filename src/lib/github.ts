import { unstable_cache } from "next/cache";
import { buildCalendar, parsePublicCalendar, type Calendar } from "./github-calendar";

const levels = ["NONE", "FIRST_QUARTILE", "SECOND_QUARTILE", "THIRD_QUARTILE", "FOURTH_QUARTILE"];
type GraphQLDay = { date: string; contributionCount: number; contributionLevel: string };

async function graphQLCalendar(login: string, token: string): Promise<Calendar> {
  const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", "User-Agent": "signal-to-launch" },
    body: JSON.stringify({
      query: `query Contributions($login: String!) {
        user(login: $login) { contributionsCollection { contributionCalendar {
          weeks { contributionDays { date contributionCount contributionLevel } }
        } } }
      }`,
      variables: { login },
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error("GitHub GraphQL request failed");
  const payload = await response.json() as { data?: { user?: { contributionsCollection?: { contributionCalendar?: { weeks: { contributionDays: GraphQLDay[] }[] } } } } };
  const weeks = payload.data?.user?.contributionsCollection?.contributionCalendar?.weeks;
  if (!weeks?.length) throw new Error("GitHub GraphQL calendar is unavailable");
  return buildCalendar(weeks.flatMap(week => week.contributionDays.map(day => ({
    date: day.date, count: day.contributionCount, level: Math.max(0, levels.indexOf(day.contributionLevel)),
  }))));
}

export const getContributions = unstable_cache(async (login: string): Promise<Calendar> => {
  const token = process.env.GITHUB_TOKEN;
  if (token) {
    const calendar = await graphQLCalendar(login, token).catch(() => null);
    if (calendar) return calendar;
  }

  const bucket = Math.floor(Date.now() / 300000);
  const response = await fetch(`https://github.com/users/${encodeURIComponent(login)}/contributions?refresh=${bucket}`, {
    headers: { "Accept-Language": "en-US" },
    cache: "no-store",
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error("GitHub public calendar request failed");
  return parsePublicCalendar(await response.text());
}, ["github-contribution-calendar-v3"], { revalidate: 300 });
