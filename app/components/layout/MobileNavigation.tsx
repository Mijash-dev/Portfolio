import { navigationItems, toSectionId } from "@/data/navigation";
interface MobileNavigationProps { onNavigate: () => void; }
export function MobileNavigation({ onNavigate }: MobileNavigationProps) { return <nav className="mx-5 mt-2 grid rounded-2xl border border-zinc-200 bg-paper p-2 shadow-card dark:border-zinc-800 dark:bg-[#17181b] lg:hidden">{navigationItems.map((item) => <a onClick={onNavigate} key={item} href={`#${toSectionId(item)}`} className="rounded-xl px-4 py-3 text-sm hover:bg-zinc-100 dark:hover:bg-zinc-800">{item}</a>)}</nav>; }
