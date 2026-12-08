export type Contribution = { date: string; count: number; level: number };
export type Calendar = { total: number; weeks: Contribution[][] };

export function dayOfWeek(date: string) {
  return new Date(`${date}T00:00:00Z`).getUTCDay();
}

export function buildCalendar(days: Contribution[]): Calendar {
  const weeks: Contribution[][] = [];
  const unique = [...new Map(days.map(day => [day.date, day])).values()];
  unique.sort((a, b) => a.date.localeCompare(b.date));
  for (const day of unique) {
    if (!weeks.length || dayOfWeek(day.date) === 0) weeks.push([]);
    weeks[weeks.length - 1].push(day);
  }
  return { total: unique.reduce((sum, day) => sum + day.count, 0), weeks };
}

export function parsePublicCalendar(html: string) {
  const counts = new Map<string, number>();
  for (const [, id, count] of html.matchAll(/<tool-tip\b[^>]*\bfor="(contribution-day-component-[\d-]+)"[^>]*>\s*(No|[\d,]+)\s+contributions?\b/gi)) {
    counts.set(id, count.toLowerCase() === "no" ? 0 : Number(count.replaceAll(",", "")));
  }
  const days: Contribution[] = [];
  for (const [cell] of html.matchAll(/<td\b[^>]*\bdata-date="\d{4}-\d{2}-\d{2}"[^>]*>/g)) {
    const date = cell.match(/\bdata-date="([^"]+)"/)?.[1];
    const id = cell.match(/\bid="([^"]+)"/)?.[1];
    const level = cell.match(/\bdata-level="([0-4])"/)?.[1];
    const count = id ? counts.get(id) : undefined;
    if (date && level !== undefined && count !== undefined) days.push({ date, count, level: Number(level) });
  }
  const calendar = buildCalendar(days);
  if (calendar.weeks.length < 52 || days.length < 360) throw new Error("GitHub returned an incomplete contribution calendar");
  return calendar;
}
