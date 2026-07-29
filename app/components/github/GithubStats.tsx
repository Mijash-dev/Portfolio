import { Github, Users } from "lucide-react";
import type { GithubUser } from "@/types/github";

interface GithubStatsProps { user: GithubUser; totalStars: number; }
export function GithubStats({ user, totalStars }: GithubStatsProps) { return <div className="flex items-start justify-between"><div><a href={user.profileUrl} target="_blank" rel="noreferrer" className="font-semibold hover:text-blue-600">@{user.login}</a><p className="mt-1 text-sm muted">{user.publicRepos} public repos · {user.followers} followers · {totalStars} stars</p></div><div className="flex items-center gap-2 text-zinc-400"><Users size={18}/><Github size={20}/></div></div>; }
