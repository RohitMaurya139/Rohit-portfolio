"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, GitFork, Github, Star } from "lucide-react";
import type { GitHubProfilePayload } from "@/types/portfolio";
import { PROFILE } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { formatRelativeDate } from "@/lib/utils";

const LANG_COLORS: Record<string, string> = {
  JavaScript: "#D9FF43",
  TypeScript: "#4169E1",
  Python: "#FF6B4A",
  HTML: "#171717",
  CSS: "#7894FF",
  "Jupyter Notebook": "#FF8066",
};

export function GitHubActivitySection() {
  const [data, setData] = useState<GitHubProfilePayload | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch("/api/github")
      .then(async (res) => {
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || "GitHub API unavailable.");
        return json as GitHubProfilePayload;
      })
      .then((payload) => {
        if (active) setData(payload);
      })
      .catch((err: Error) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const totalLangCount = data
    ? data.languages.reduce((sum, l) => sum + l.count, 0)
    : 0;

  return (
    <section
      id="github"
      className="border-b-2 border-[var(--border)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1220px] px-6 sm:px-8">
        <SectionHeading
          index="06"
          label="GitHub Activity"
          title="Public repositories."
          description="Live data from the GitHub REST API for @RohitMaurya139. Rate-limit safe and cached server-side."
          accent="lime"
          align="split"
          action={
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="nb-btn inline-flex items-center gap-2 bg-[#171717] px-4 py-2.5 text-[13px] font-bold text-[#F9F7F1] dark:bg-[var(--accent-lime)] dark:text-[#171717]"
            >
              <Github className="h-4 w-4" strokeWidth={2} />
              <span>@{PROFILE.githubUsername}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          }
        />

        {loading ? (
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="h-28 animate-pulse border-2 border-[var(--border)] bg-[var(--bg-subtle)]"
              />
            ))}
          </div>
        ) : error ? (
          <div className="mt-10 border-2 border-[var(--border)] bg-[var(--surface)] p-6 nb-shadow">
            <p className="text-sm font-medium text-[var(--text-secondary)]">{error}</p>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="nb-btn mt-4 inline-flex items-center gap-2 bg-[var(--accent-lime)] px-4 py-2 text-xs font-bold text-[#171717]"
            >
              <span>Open GitHub Profile</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        ) : data ? (
          <div className="mt-12 space-y-8">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="border-2 border-[var(--border)] bg-[var(--accent-lime)] p-5 text-[#171717] nb-shadow-sm">
                <p className="font-mono text-[10.5px] font-bold uppercase">
                  Public Repos
                </p>
                <p className="font-heading mt-1 text-4xl font-bold">
                  {data.user.publicRepos}
                </p>
              </div>
              <div className="border-2 border-[var(--border)] bg-[var(--surface)] p-5 nb-shadow-sm">
                <p className="font-mono text-[10.5px] font-bold text-[var(--text-muted)] uppercase">
                  Followers
                </p>
                <p className="font-heading mt-1 text-4xl font-bold text-[var(--text-primary)]">
                  {data.user.followers}
                </p>
              </div>
              <div className="border-2 border-[var(--border)] bg-[var(--surface)] p-5 nb-shadow-sm">
                <p className="font-mono text-[10.5px] font-bold text-[var(--text-muted)] uppercase">
                  Following
                </p>
                <p className="font-heading mt-1 text-4xl font-bold text-[var(--text-primary)]">
                  {data.user.following}
                </p>
              </div>
              <div className="border-2 border-[var(--border)] bg-[var(--surface)] p-5 nb-shadow-sm">
                <p className="font-mono text-[10.5px] font-bold text-[var(--text-muted)] uppercase">
                  Languages
                </p>
                <p className="font-heading mt-1 text-4xl font-bold text-[var(--text-primary)]">
                  {data.languages.length}
                </p>
              </div>
            </div>

            {totalLangCount > 0 ? (
              <div>
                <div className="flex h-4 w-full overflow-hidden border-2 border-[var(--border)]">
                  {data.languages.map((lang) => (
                    <span
                      key={lang.name}
                      style={{
                        width: `${(lang.count / totalLangCount) * 100}%`,
                        backgroundColor: LANG_COLORS[lang.name] || "#4169E1",
                      }}
                      title={`${lang.name}: ${lang.count} repos`}
                    />
                  ))}
                </div>
                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] font-semibold text-[var(--text-primary)]">
                  {data.languages.map((lang) => (
                    <span key={lang.name} className="inline-flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 border border-[var(--border)]"
                        style={{
                          backgroundColor: LANG_COLORS[lang.name] || "#4169E1",
                        }}
                      />
                      <span>{lang.name}</span>
                      <span className="text-[var(--text-muted)]">({lang.count})</span>
                    </span>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="divide-y-2 divide-[var(--border)] border-t-2 border-b-2 border-[var(--border)]">
              {data.recentRepos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.htmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid gap-2 py-4 transition-colors hover:bg-[var(--bg-subtle)] sm:px-3 md:grid-cols-12 md:items-center"
                >
                  <div className="flex items-center gap-2.5 md:col-span-4">
                    <span
                      className="h-2.5 w-2.5 shrink-0 border border-[var(--border)]"
                      style={{
                        backgroundColor:
                          (repo.language && LANG_COLORS[repo.language]) || "#4169E1",
                      }}
                    />
                    <span className="truncate font-mono text-[13px] font-bold text-[var(--text-primary)] group-hover:underline">
                      {repo.name}
                    </span>
                  </div>
                  <p className="truncate text-[13.5px] text-[var(--text-secondary)] md:col-span-5">
                    {repo.description || "Public repository on GitHub"}
                  </p>
                  <div className="flex items-center gap-4 font-mono text-[11px] font-semibold text-[var(--text-muted)] md:col-span-3 md:justify-end">
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3.5 w-3.5" />
                      {repo.stars}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <GitFork className="h-3.5 w-3.5" />
                      {repo.forks}
                    </span>
                    <span>{formatRelativeDate(repo.pushedAt)}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
