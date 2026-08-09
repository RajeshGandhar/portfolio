// GitHub API utility — fetches public repos for the portfolio owner.
// Called from server components only; never expose this to the client.

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics: string[];
  updated_at: string;
  fork: boolean;
  archived: boolean;
}

const GITHUB_USERNAME = "RajeshGandhar";

// Repos to surface first (pinned equivalent — GitHub API has no public pinned-repos endpoint)
const PRIORITY_REPOS = ["vedaglows", "real-estate-marketplace", "portfolio"];

export async function getPublicRepos(): Promise<GitHubRepo[]> {
  try {
    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=30&type=owner`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          "X-GitHub-Api-Version": "2022-11-28",
          // Add GITHUB_TOKEN env if available to raise rate limit from 60 to 5000/hr
          ...(process.env.GITHUB_TOKEN
            ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
            : {}),
        },
        next: { revalidate: 86400 }, // 24h ISR
      }
    );

    if (!res.ok) return [];

    const repos: GitHubRepo[] = await res.json();

    // Filter: exclude forks and archived repos
    const owned = repos.filter((r) => !r.fork && !r.archived);

    // Sort: priority repos first, then by updated_at descending
    owned.sort((a, b) => {
      const aIdx = PRIORITY_REPOS.indexOf(a.name.toLowerCase());
      const bIdx = PRIORITY_REPOS.indexOf(b.name.toLowerCase());
      if (aIdx !== -1 && bIdx !== -1) return aIdx - bIdx;
      if (aIdx !== -1) return -1;
      if (bIdx !== -1) return 1;
      return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
    });

    return owned.slice(0, 6);
  } catch {
    return [];
  }
}

export function formatRepoDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("en-IN", { month: "short", year: "numeric" });
}

// Language → color mapping (subset of github-linguist defaults)
const LANG_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  "CSS": "#563d7c",
  HTML: "#e34c26",
  Go: "#00ADD8",
  Rust: "#dea584",
  Java: "#b07219",
  "C#": "#178600",
  "C++": "#f34b7d",
  Shell: "#89e051",
  MDX: "#fcb32c",
  SCSS: "#c6538c",
  Prisma: "#0c344b",
};

export function getLangColor(lang: string | null): string {
  if (!lang) return "#4a5568";
  return LANG_COLORS[lang] ?? "#8b95a1";
}
