"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Calendar } from "@/lib/github-calendar";
import { ActivityGrid } from "./activity-grid";

const refreshInterval = 5 * 60 * 1000;

export function ActivityPanel({ login, initial, snapshotThrough }: {
  login: string;
  initial: Calendar | null;
  snapshotThrough?: string;
}) {
  const [calendar, setCalendar] = useState(initial);
  const [snapshot, setSnapshot] = useState(snapshotThrough);

  useEffect(() => {
    let active = true;
    let pending = false;
    const controller = new AbortController();
    async function refresh() {
      if (pending || document.visibilityState === "hidden") return;
      pending = true;
      try {
        const response = await fetch("/api/contributions", { cache: "no-store", signal: controller.signal });
        if (!response.ok) return;
        const result = await response.json() as { calendar: Calendar };
        if (active && Array.isArray(result.calendar?.weeks) && Number.isFinite(result.calendar.total)) {
          setCalendar(result.calendar);
          setSnapshot(undefined);
        }
      } catch {
        // Keep the last available calendar when GitHub is temporarily unreachable.
      } finally {
        pending = false;
      }
    }
    void refresh();
    const timer = window.setInterval(refresh, refreshInterval);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      active = false;
      controller.abort();
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  return <>
    <div className="activity-ledger-head">
      {calendar ? <p><strong>{calendar.total.toLocaleString("en-US")}</strong> <span>contributions in the past year</span></p>
        : <p>Contribution data is temporarily unavailable.</p>}
      <a className="student-text-link" href={`https://github.com/${encodeURIComponent(login)}`}>@{login} <ArrowUpRight size={16} aria-hidden /></a>
    </div>
    {calendar && <ActivityGrid weeks={calendar.weeks} total={calendar.total} />}
    {snapshot && <p className="activity-snapshot mono">Public GitHub snapshot · {snapshot}</p>}
  </>;
}
