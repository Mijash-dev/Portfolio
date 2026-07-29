interface TechnologyBadgeProps { children: React.ReactNode; className?: string; }
export function TechnologyBadge({ children, className = "" }: TechnologyBadgeProps) { return <span className={`rounded-md bg-zinc-100 px-2.5 py-1.5 text-xs text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 ${className}`}>{children}</span>; }
