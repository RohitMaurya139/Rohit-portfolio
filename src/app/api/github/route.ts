import { NextResponse } from "next/server";
import { PROFILE } from "@/data/profile";
import type { GitHubProfilePayload, GitHubRepoSummary } from "@/types/portfolio";

export const revalidate = 1800; // 30 min cache

let cachedPayload: GitHubProfilePayload | null = null;
let cachedAt = 0;
const CACHE_TTL_MS = 30 * 60 * 1000;

interface RawRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  pushed_at: string;
  fork: boolean;
  archived: boolean;
  topics?: string[];
}

interface RawUser {
  login: string;
  name: string | null;
  bio: string | null;
  avatar_url: string;
  html_url: string;
  location: string | null;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
}

export async function GET() {
  if (cachedPayload && Date.now() - cachedAt < CACHE_TTL_MS) {
    return NextResponse.json(cachedPayload, {
      headers: { "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=3600" },
    });
  }

  const username = PROFILE.githubUsername;
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "RohitMauryaPortfolio/1.0",
  };
  const githubToken = (process.env.GITHUB_TOKEN || "")
    .trim()
    .replace(/^['"]|['"]$/g, "");
  if (githubToken) {
    headers.Authorization = `Bearer ${githubToken}`;
  }

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, {
        headers,
        next: { revalidate: 1800 },
        signal: AbortSignal.timeout(10000),
      }),
      fetch(
        `https://api.github.com/users/${username}/repos?per_page=100&sort=pushed&direction=desc`,
        {
          headers,
          next: { revalidate: 1800 },
          signal: AbortSignal.timeout(10000),
        }
      ),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      if (cachedPayload) {
        return NextResponse.json({ ...cachedPayload, stale: true }, { status: 200 });
      }
      const rateLimited = userRes.status === 403 || reposRes.status === 403;
      return NextResponse.json(
        {
          error: rateLimited
            ? "GitHub API rate limit reached temporarily. Visit github.com/RohitMaurya139 directly."
            : "Unable to load live GitHub data right now.",
        },
        { status: rateLimited ? 429 : 502 }
      );
    }

    const user: RawUser = await userRes.json();
    const rawRepos: RawRepo[] = await reposRes.json();

    const ownRepos = rawRepos.filter(
      (r) => !r.fork && r.name.toLowerCase() !== username.toLowerCase()
    );
    const toSummary = (r: RawRepo): GitHubRepoSummary => ({
      id: r.id,
      name: r.name,
      description: r.description,
      htmlUrl: r.html_url,
      homepage: r.homepage,
      language: r.language,
      stars: r.stargazers_count,
      forks: r.forks_count,
      updatedAt: r.updated_at,
      pushedAt: r.pushed_at,
      topics: r.topics || [],
    });

    const langCounts = new Map<string, number>();
    for (const r of ownRepos) {
      if (r.language) {
        langCounts.set(r.language, (langCounts.get(r.language) || 0) + 1);
      }
    }

    const languages = [...langCounts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 7)
      .map(([name, count]) => ({ name, count }));

    const recentRepos = ownRepos.slice(0, 6).map(toSummary);

    const payload: GitHubProfilePayload = {
      configured: true,
      user: {
        login: user.login,
        name: user.name,
        bio: user.bio,
        avatarUrl: user.avatar_url,
        htmlUrl: user.html_url,
        location: user.location,
        publicRepos: user.public_repos,
        followers: user.followers,
        following: user.following,
        createdAt: user.created_at,
      },
      repos: ownRepos.slice(0, 12).map(toSummary),
      recentRepos,
      languages,
      fetchedAt: new Date().toISOString(),
    };

    cachedPayload = payload;
    cachedAt = Date.now();

    return NextResponse.json(payload, {
      headers: { "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=3600" },
    });
  } catch {
    if (cachedPayload) {
      return NextResponse.json({ ...cachedPayload, stale: true }, { status: 200 });
    }
    return NextResponse.json(
      { error: "Unable to reach GitHub API right now." },
      { status: 502 }
    );
  }
}
