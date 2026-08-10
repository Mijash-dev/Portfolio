import { motion } from "framer-motion";
import type { ContributionDay, GithubContributionData, GithubUser } from "@/types/github";
import { GithubStats } from "@/app/components/github/GithubStats";

type CalendarMode = "active-window" | "latest-window";

interface GithubContributionCalendarProps {
  contributions: GithubContributionData | null;
  user: GithubUser;
  totalStars: number;
  weeks?: number;
  mode?: CalendarMode;
  scrollable?: boolean;
  cellSize?: number;
  gap?: number;
}

type CalendarCell = ContributionDay | null;

const levelClass = [
  "bg-[#F3F4F6] border border-zinc-200/80 dark:bg-[#25272B] dark:border-[#2f333a]",
  "bg-[#D1FAE5] dark:bg-[#123B2E]",
  "bg-[#6EE7B7] dark:bg-[#167A5B]",
  "bg-[#10B981] dark:bg-[#22A879]",
  "bg-[#047857] dark:bg-[#6EE7B7]",
];

function toDateKey(date: Date) {
  return date.toISOString().slice(0, 10);
}
function startOfMonday(date: Date) {
  const monday = new Date(date);
  // (date.getDay() + 6) % 7 converts Sun(0)->6, Mon(1)->0, ...
  monday.setDate(date.getDate() - ((date.getDay() + 6) % 7));
  monday.setHours(0, 0, 0, 0);
  return monday;
}

function buildContributionWeeks(days: ContributionDay[]): CalendarCell[][] {
  if (!days.length) return [];
  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));
  const firstAvailable = new Date(`${sorted[0].date}T00:00:00`);
  const latest = new Date(`${sorted.at(-1)?.date}T00:00:00`);
  const firstMonday = startOfMonday(firstAvailable);
  const lastMonday = startOfMonday(latest);
  const contributionByDate = new Map(sorted.map((day) => [day.date, day]));
  const totalWeeks = Math.floor((lastMonday.getTime() - firstMonday.getTime()) / 604_800_000) + 1;

  return Array.from({ length: totalWeeks }, (_, weekIndex) =>
    Array.from({ length: 7 }, (_, dayIndex) => {
      const date = new Date(firstMonday);
      date.setDate(firstMonday.getDate() + weekIndex * 7 + dayIndex);
      const dateKey = toDateKey(date);
      return contributionByDate.get(dateKey) ?? null;
    }),
  );
}

function findLastActiveWeekIndex(weeks: CalendarCell[][]) {
  for (let index = weeks.length - 1; index >= 0; index -= 1) {
    const week = weeks[index];
    if (week.some((day) => !!day && day.count > 0)) return index;
  }
  return -1;
}

export function getContributionWeeks(days: ContributionDay[], requestedWeeks: number, mode: CalendarMode = "active-window"): CalendarCell[][] {
  const weeks = buildContributionWeeks(days);
  if (!weeks.length) return [];

  if (mode === "latest-window") {
    const startWeek = Math.max(0, weeks.length - requestedWeeks);
    return weeks.slice(startWeek);
  }

  const lastActiveWeekIndex = findLastActiveWeekIndex(weeks);
  if (lastActiveWeekIndex === -1) {
    const startWeek = Math.max(0, weeks.length - requestedWeeks);
    return weeks.slice(startWeek);
  }

  const start = Math.max(0, lastActiveWeekIndex - requestedWeeks + 1);
  return weeks.slice(start, lastActiveWeekIndex + 1);
}

export function GithubContributionCalendar({
  contributions,
  user,
  totalStars,
  weeks = 24,
  mode = "active-window",
  scrollable = true,
  cellSize = 18,
  gap = 6,
}: GithubContributionCalendarProps) {
  const recentWeeks = contributions ? getContributionWeeks(contributions.days, weeks, mode) : [];

  // compute month labels aligned with the final display weeks
  const monthLabels = recentWeeks
    .map((week) => week.find(Boolean)?.date ?? "")
    .map((date, index, dates) =>
      date && (index === 0 || date.slice(5, 7) !== dates[index - 1]?.slice(5, 7))
        ? new Intl.DateTimeFormat("en", { month: "short" }).format(new Date(`${date}T00:00:00`))
        : "",
    );

  const minColumnSize = `${cellSize}px`;
  const gridStyle = {
    gridAutoColumns: `minmax(${minColumnSize}, 1fr)`,
    gridAutoRows: `${cellSize}px`,
    gap: `${gap}px`,
  };
  const labelStyle = {
    display: 'grid',
    gridAutoFlow: 'column' as const,
    gridAutoColumns: `minmax(${minColumnSize}, 1fr)`,
    gap: `${gap}px`,
  };
  const weekLabelHeight = cellSize * 7 + gap * 6;

  // helper to render intensity squares
  const renderCell = (day: ContributionDay | null, index: number) => {
    if (!day) return <span key={`empty-${index}`} className="h-full w-full rounded-[6px] border border-zinc-200/70 bg-zinc-100 dark:border-[#3A3F47] dark:bg-[#2B2F36]" />;
    const color = levelClass[day.level] ?? levelClass[0];
    return (
      <motion.span
        key={day.date}
        initial={{ opacity: 0, translateY: 3 }}
        animate={{ opacity: 1, translateY: 0 }}
        whileHover={{ scale: 1.08 }}
        transition={{ duration: 0.15, delay: Math.min(index * 0.012, 0.6) }}
        title={`${day.date}: ${day.count} contributions`}
        className={`h-full w-full rounded-[6px] ${color} block cursor-pointer transition-all duration-150`}
      />
    );
  };

  return (
    <div className="w-full max-w-full overflow-hidden rounded-2xl border border-zinc-200 bg-white p-4 shadow-card dark:border-[#2f333d] dark:bg-[#17181d] sm:p-5">
      <GithubStats user={user} totalStars={totalStars} />
      {contributions && recentWeeks.length ? (
        <>
          <div
            className={"mt-7 w-full max-w-full " + (scrollable ? "overflow-x-auto overflow-y-hidden scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" : "")}
            style={scrollable ? { touchAction: "pan-x", WebkitOverflowScrolling: "touch" } : undefined}
            onWheel={scrollable ? (event) => {
              if (Math.abs(event.deltaX) < Math.abs(event.deltaY)) {
                event.currentTarget.scrollLeft += event.deltaY;
              }
            } : undefined}
          >
            <div className="w-full min-w-0">
              {/* Month labels - align to week columns. Each label occupies (cellSize) width — gaps are handled by the container spacing */}
              <div className="min-w-full pl-9 text-xs text-zinc-500" style={labelStyle}>
                {monthLabels.map((label, index) => (
                  <span key={`${label}-${index}`} className="truncate" style={{ minWidth: `${cellSize}px`, textAlign: "left" }}>
                    {label}
                  </span>
                ))}
              </div>

              <div className="mt-2 flex min-w-0 gap-2">
                <div className="flex w-7 shrink-0 flex-col justify-between py-0.5 text-[10px] text-zinc-500" style={{ height: weekLabelHeight }}>
                  {/* responsive weekday labels: compact on small screens, full weekdays on larger */}
                  <div className="block md:hidden">
                    <span>Mon</span>
                    <span>Wed</span>
                    <span>Fri</span>
                  </div>
                  <div className="hidden md:flex md:flex-col md:justify-between md:h-full">
                    <span className="text-[10px]">Mon</span>
                    <span className="text-[10px]">Tue</span>
                    <span className="text-[10px]">Wed</span>
                    <span className="text-[10px]">Thu</span>
                    <span className="text-[10px]">Fri</span>
                    <span className="text-[10px]">Sat</span>
                    <span className="text-[10px]">Sun</span>
                  </div>
                </div>

                <div className="grid min-w-0 flex-1 grid-flow-col grid-rows-7" style={gridStyle}>
                  {recentWeeks.flat().map((day, index) => renderCell(day, index))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between text-xs text-zinc-500">
            <span>{(() => {
              const approxMonths = Math.max(1, Math.round((weeks * 7) / 30));
              if (approxMonths >= 12) return "Last 12 Months";
              return `Last ${approxMonths} Month${approxMonths > 1 ? 's' : ''}`;
            })()}</span>
            <span className="flex items-center gap-2">
              <span className="mr-1">Less</span>
              <div className="flex items-center gap-1">
                {levelClass.map((color, index) => (
                  <i key={index} className={`rounded-[3px] ${color}`} style={{ width: cellSize, height: cellSize, display: 'inline-block' }} />
                ))}
              </div>
              <span className="ml-1">More</span>
            </span>
          </div>
        </>
      ) : (
        <p className="mt-7 rounded-xl bg-zinc-50 p-4 text-sm muted dark:bg-zinc-900">Contribution activity is temporarily unavailable.</p>
      )}
    </div>
  );
}
