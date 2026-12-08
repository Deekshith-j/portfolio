"use client";

import { useInView, useMotionValueEvent, useSpring } from "motion/react";
import { useCallback, useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { useReducedPreference } from "@/components/motion/use-reduced-preference";
import { dayOfWeek, type Contribution } from "@/lib/github-calendar";

const rows = 7;
const pitch = 15;
const cell = 12;
const density = 2;
const formatMonth = new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" });
const formatDay = new Intl.DateTimeFormat("en", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
const activityColors = ["#e3e7ef", "#c0ccef", "#8ba2df", "#5373c5", "#233e9c"];

export function ActivityGrid({ weeks, total }: { weeks: Contribution[][]; total: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const detailsId = useId();
  const seen = useInView(view, { once: true, amount: .4 });
  const reduced = useReducedPreference();
  const reveal = useSpring(0, { stiffness: 70, damping: 24 });
  const [selection, select] = useState<number | null>(null);
  const width = weeks.length * pitch;
  const points = useMemo(() => weeks.flatMap((week, column) => week.map(day => ({
    ...day, column, row: dayOfWeek(day.date),
  }))), [weeks]);
  const chosen = selection === null ? null : points[selection];

  const paint = useCallback((value: number) => {
    const context = canvas.current?.getContext("2d");
    if (!context) return;
    context.clearRect(0, 0, width * density, rows * pitch * density);
    for (const point of points) {
      const threshold = (weeks.length - point.column - 1 + point.row * .36) / (weeks.length + 18);
      context.globalAlpha = .14 + .86 * Math.min(1, Math.max(0, (value - threshold) * 10));
      context.fillStyle = activityColors[point.level] ?? activityColors[0];
      context.fillRect(point.column * pitch * density, point.row * pitch * density, cell * density, cell * density);
    }
    if (chosen) {
      context.globalAlpha = 1;
      context.strokeStyle = "#986909";
      context.lineWidth = 2 * density;
      context.strokeRect(chosen.column * pitch * density + density, chosen.row * pitch * density + density, (cell - 2) * density, (cell - 2) * density);
    }
  }, [chosen, points, weeks.length, width]);

  useMotionValueEvent(reveal, "change", paint);
  useEffect(() => {
    if (reduced) reveal.jump(1);
    else if (seen) reveal.set(1);
    paint(reveal.get());
  }, [paint, reduced, reveal, seen]);

  function pickDay(event: PointerEvent<HTMLCanvasElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    const column = Math.floor((event.clientX - box.left) / box.width * weeks.length);
    const row = Math.floor((event.clientY - box.top) / box.height * rows);
    const index = points.findIndex(point => point.column === column && point.row === row);
    if (index !== -1) select(index);
  }

  function moveDay(event: KeyboardEvent<HTMLCanvasElement>) {
    const steps: Record<string, number> = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 };
    const step = steps[event.key];
    if (!step) return;
    event.preventDefault();
    const next = Math.min(points.length - 1, Math.max(0, (selection ?? points.length - 1) + step));
    select(next);
    const box = event.currentTarget.getBoundingClientRect();
    const viewport = view.current?.getBoundingClientRect();
    if (viewport) {
      const center = box.left + (points[next].column + .5) * box.width / weeks.length;
      if (center < viewport.left || center > viewport.right) view.current?.scrollBy({ left: center - (viewport.left + viewport.width / 2), behavior: "instant" });
    }
  }

  let previousMonth = "";
  return <>
    <div className="activity-viewport" ref={view} data-lenis-prevent-horizontal>
      <div className="activity-sheet">
        <div className="activity-months mono" aria-hidden="true">
          {weeks.map((week, index) => {
            const month = formatMonth.format(new Date(`${week[0].date}T00:00:00Z`));
            if (month === previousMonth) return null;
            previousMonth = month;
            return <span key={week[0].date} style={{ left: `min(${index / weeks.length * 100}%, calc(100% - 3ch))` }}>{month}</span>;
          })}
        </div>
        <canvas className="activity-grid" ref={canvas} width={width * density} height={rows * pitch * density}
          data-days={points.length} tabIndex={0} role="img" aria-describedby={detailsId}
          aria-label={`GitHub contribution calendar with ${total.toLocaleString("en-US")} contributions. Use the arrow keys to inspect dates.`}
          onPointerMove={pickDay} onPointerDown={pickDay} onKeyDown={moveDay} />
      </div>
    </div>
    <div className="activity-note">
      <p id={detailsId} aria-live="polite">{chosen ? `${formatDay.format(new Date(`${chosen.date}T00:00:00Z`))} · ${chosen.count} ${chosen.count === 1 ? "contribution" : "contributions"}` : "Daily contributions"}</p>
      <span className="activity-legend">Less {activityColors.map(color => <i key={color} style={{ background: color }} aria-hidden="true" />)} More</span>
    </div>
  </>;
}
