"use client";
import { useEffect, useState } from "react";
import type { GithubPortfolioData } from "@/types/github";

interface GithubState { data: GithubPortfolioData | null; loading: boolean; error: boolean; }
export function useGithub(weeks = 9): GithubState {
  const [state, setState] = useState<GithubState>({ data: null, loading: true, error: false });
  useEffect(() => { let active = true; fetch(`/api/github?weeks=${weeks}`).then((response) => { if (!response.ok) throw new Error("GitHub data unavailable"); return response.json() as Promise<GithubPortfolioData>; }).then((data) => active && setState({ data, loading: false, error: false })).catch(() => active && setState({ data: null, loading: false, error: true })); return () => { active = false; }; }, [weeks]);
  return state;
}
