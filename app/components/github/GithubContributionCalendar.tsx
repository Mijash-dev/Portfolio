import { motion } from "framer-motion";
import type { ContributionDay, GithubContributionData, GithubUser } from "@/types/github";
import { GithubStats } from "./GithubStats";

interface GithubContributionCalendarProps {
  contributions: GithubContributionData | null;
  user: GithubUser;
  totalStars: number;
  weeks?: number;
  cellSize?: number;
  gap?: number;
}

type CalendarCell = ContributionDay | null;
const levelClass = ["bg-zinc-200 dark:bg-zinc-900", "bg-blue-100 dark:bg-blue-950", "bg-blue-300 dark:bg-blue-800", "bg-blue-500 dark:bg-blue-600", "bg-blue-700 dark:bg-blue-500"];

function toDateKey(date: Date) { return date.toISOString().slice(0, 10); }
function startOfMonday(date: Date) { const monday = new Date(date); monday.setDate(date.getDate() - ((date.getDay() + 6) % 7)); return monday; }

export function getContributionWeeks(days: ContributionDay[], requestedWeeks: number): CalendarCell[][] {
  if (!days.length) return [];
  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));
  const firstAvailable = new Date(`${sorted[0].date}T00:00:00`);
  const latest = new Date(`${sorted.at(-1)?.date}T00:00:00`);
  const latestMonday = startOfMonday(latest);
  const firstMonday = startOfMonday(firstAvailable);
  const availableWeeks = Math.min(requestedWeeks, Math.floor((latestMonday.getTime() - firstMonday.getTime()) / 604_800_000) + 1);
  const start = new Date(latestMonday);
  start.setDate(latestMonday.getDate() - ((availableWeeks - 1) * 7));
  const contributionByDate = new Map(sorted.map((day) => [day.date, day]));
  return Array.from({ length: availableWeeks }, (_, weekIndex) => Array.from({ length: 7 }, (_, dayIndex) => {
    const date = new Date(start);
    date.setDate(start.getDate() + (weekIndex * 7) + dayIndex);
    if (date < firstAvailable || date > latest) return null;
    return contributionByDate.get(toDateKey(date)) ?? null;
  }));
}

export function GithubContributionCalendar({ contributions, user, totalStars, weeks = 9, cellSize = 16, gap = 4 }: GithubContributionCalendarProps) {
  const recentWeeks = contributions ? getContributionWeeks(contributions.days, weeks) : [];
  const monthLabels = recentWeeks.map((week) => week.find(Boolean)?.date ?? "").map((date, index, dates) => date && (index === 0 || date.slice(5, 7) !== dates[index - 1]?.slice(5, 7)) ? new Intl.DateTimeFormat("en", { month: "short" }).format(new Date(`${date}T00:00:00`)) : "");
  const gridStyle = { gridAutoColumns: `${cellSize}px`, gridTemplateRows: `repeat(7, ${cellSize}px)`, gap: `${gap}px` };
  const weekLabelHeight = (cellSize * 7) + (gap * 6);
  return <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-card dark:border-zinc-800 dark:bg-[#17181b]"><GithubStats user={user} totalStars={totalStars}/>{contributions && recentWeeks.length ? <><div className="mt-7 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"><div className="w-max min-w-full"><div className="flex pl-9 text-xs text-zinc-500" style={{ gap: `${gap}px` }}>{monthLabels.map((label, index) => <span key={`${label}-${index}`} style={{ width: cellSize }}>{label}</span>)}</div><div className="mt-2 flex gap-2"><div className="flex w-7 shrink-0 flex-col justify-between py-0.5 text-[10px] text-zinc-500" style={{ height: weekLabelHeight }}><span>Mon</span><span>Wed</span><span>Fri</span></div><div className="grid w-max grid-flow-col grid-rows-7" style={gridStyle}>{recentWeeks.flat().map((day, index) => day ? <motion.span key={day.date} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.24, delay: Math.min(index * 0.015, 0.5) }} title={`${day.date}: contribution activity level ${day.level}`} className={`rounded-[3px] ${levelClass[day.level] ?? levelClass[0]}`}/> : <span key={`empty-${index}`} className="rounded-[3px] bg-transparent"/>)}</div></div></div></div><div className="mt-5 flex items-center justify-between text-xs text-zinc-500"><span>Last 2 Months</span><span className="flex items-center gap-1.5">Less {levelClass.map((color, index) => <i key={index} className={`size-3 rounded-[3px] ${color}`}/>)} More</span></div></> : <p className="mt-7 rounded-xl bg-zinc-50 p-4 text-sm muted dark:bg-zinc-900">Contribution activity is temporarily unavailable.</p>}</div>;
}
