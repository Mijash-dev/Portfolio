"use client";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { navigationItems, toSectionId, type NavigationItem } from "@/data/navigation";
import { ThemeToggle } from "@/app/components/ui/ThemeToggle";
import { MobileNavigation } from "./MobileNavigation";

interface HeaderProps { activeSection: NavigationItem; }
export function Header({ activeSection }: HeaderProps) { const [mobileOpen, setMobileOpen] = useState(false); return <header className="fixed inset-x-0 top-0 z-50"><div className="mx-auto mt-3 flex max-w-6xl items-center justify-between rounded-2xl border border-zinc-200/80 bg-paper/80 px-4 py-3 backdrop-blur-md sm:px-5 dark:border-zinc-800/80 dark:bg-[#0d0e10]/80"><a href="#home" className="text-sm font-semibold tracking-tight">MG<span className="text-blue-600">.</span></a><nav className="hidden items-center gap-1 lg:flex">{navigationItems.map((item) => <a key={item} href={`#${toSectionId(item)}`} className={`rounded-lg px-3 py-1.5 text-xs transition ${activeSection === item ? "bg-zinc-100 text-zinc-950 dark:bg-zinc-800 dark:text-white" : "text-zinc-500 hover:text-zinc-950 dark:hover:text-white"}`}>{item}</a>)}</nav><div className="flex items-center gap-2"><ThemeToggle/><button className="grid size-9 place-items-center rounded-full border border-zinc-200 lg:hidden dark:border-zinc-800" onClick={() => setMobileOpen((open) => !open)} aria-label="Open navigation">{mobileOpen ? <X size={17}/> : <Menu size={17}/>}</button></div></div>{mobileOpen && <MobileNavigation onNavigate={() => setMobileOpen(false)}/>}</header>; }
