"use client";

import { GithubActivity } from "@/components/github/GithubActivity";
import { GithubSkeleton } from "@/app/components/github/GithubSkeleton";
import { SectionHead } from "@/app/components/shared/SectionHead";
import { useGithub } from "@/hooks/useGithub";

export function GithubSection() {
  const { data, loading, error } = useGithub(52);
  return (
    <section id="github" data-name="GitHub" className="section">
      <SectionHead number="05 — GitHub" title="An open engineering trail." detail="A compact view of the repositories and tools I’m shaping in public." />
      {loading ? (
        <GithubSkeleton />
      ) : error || !data ? (
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 text-sm muted shadow-card dark:border-zinc-800 dark:bg-[#17181b]">GitHub data is temporarily unavailable. Please visit the profile directly later.</div>
      ) : (
        <GithubActivity data={data} />
      )}
    </section>
  );
}
