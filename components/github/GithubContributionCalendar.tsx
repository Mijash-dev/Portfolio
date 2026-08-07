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
  "bg-zinc-100 border border-zinc-200/80 dark:bg-[#2B2F36] dark:border-[#3A3F47]",
  "bg-blue-100 dark:bg-[#1F3B6A]",
  "bg-blue-300 dark:bg-[#3266D7]",
  "bg-blue-500 dark:bg-[#4D83FF]",
  "bg-blue-700 dark:bg-[#76A3FF]",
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

  const columnWidth = cellSize; // width of each week column cell
  const totalColumns = Math.max(0, recentWeeks.length);
  // total grid width accounts for gaps between columns: (columns * cellSize) + (max(0, columns - 1) * gap)
  const gridInnerMinWidth = totalColumns > 0 ? totalColumns * columnWidth + Math.max(0, totalColumns - 1) * gap : 0;
  const gridStyle = { gridAutoColumns: `${cellSize}px`, gridTemplateRows: `repeat(7, ${cellSize}px)`, gap: `${gap}px`, minWidth: `${gridInnerMinWidth}px` };
  const weekLabelHeight = cellSize * 7 + gap * 6;

  // helper to render intensity squares
  const renderCell = (day: ContributionDay | null, index: number) => {
    if (!day) return <span key={`empty-${index}`} className="rounded-[6px] border border-zinc-200/70 bg-zinc-100 dark:border-[#3A3F47] dark:bg-[#2B2F36]" style={{ width: cellSize, height: cellSize }} />;
    const color = levelClass[day.level] ?? levelClass[0];
    return (
      <motion.span
        key={day.date}
        initial={{ opacity: 0, translateY: 3 }}
        animate={{ opacity: 1, translateY: 0 }}
        whileHover={{ scale: 1.08 }}
        transition={{ duration: 0.15, delay: Math.min(index * 0.012, 0.6) }}
        title={`${day.date}: ${day.count} contributions`}
        className={`rounded-[6px] ${color} inline-block cursor-pointer transition-all duration-150`}
        style={{ width: cellSize, height: cellSize }}
      />
    );
  };

  return (
    <div className="w-full max-w-full overflow-hidden rounded-2xl border border-zinc-200 bg-white p-4 shadow-card dark:border-[#2f333d] dark:bg-[#17181d] sm:p-6">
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
            {/* inner container uses min-width to ensure the grid fills horizontally and allows scrolling when needed */}
            <div className="w-full min-w-0">
              {/* Month labels - align to week columns. Each label occupies (cellSize) width — gaps are handled by the container spacing */}
              <div className="flex min-w-max pl-9 text-xs text-zinc-500" style={{ gap: `${gap}px` }}>
                {monthLabels.map((label, index) => (
                  <span key={`${label}-${index}`} style={{ width: `${cellSize}px`, textAlign: "left" }}>
                    {label}
                  </span>
                ))}
              </div>

              <div className="mt-2 flex gap-2">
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

                <div className="grid min-w-max grid-flow-col grid-rows-7" style={gridStyle}>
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
