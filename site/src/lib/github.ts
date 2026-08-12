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

// Curated allow-list. GitHub has no public pinned-repos endpoint, and
// sorting by "recently updated" surfaced an empty repo and a
// tic-tac-toe exercise alongside a 58-table marketplace — half the
// grid undercutting the other half.
//
// Nothing is deleted from GitHub; this only decides what the
// portfolio displays. Order here is display order.
const FEATURED_REPOS = [
  "vedaglows",
  "gharbazzar",
  "gharbazaar-landing-page",
] as const;

// Repos deliberately withheld from the portfolio, with the reason.
// Kept explicit so the decision is reviewable rather than accidental.
const EXCLUDED_REPOS: Record<string, string> = {
  portfolio: "empty repository",
  "veda-glow": "superseded predecessor of vedaglows",
  "tik-tok-tak-game-gandhar-": "early learning exercise",
  "tik-tak-tok-game-by-gandhar": "early learning exercise",
  "tik-tok-game-": "early learning exercise",
};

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
    const order = FEATURED_REPOS as readonly string[];

    // Show only the curated repos: quality over quantity. A recruiter
    // should not have to work out which two of six matter.
    const featured = repos
      .filter((r) => !r.fork && !r.archived)
      // Belt and braces: even if a name is added to FEATURED_REPOS by
      // mistake, an explicitly excluded repo never reaches the page.
      .filter((r) => !(r.name.toLowerCase() in EXCLUDED_REPOS))
      .filter((r) => order.includes(r.name.toLowerCase()))
      .sort(
        (a, b) => order.indexOf(a.name.toLowerCase()) - order.indexOf(b.name.toLowerCase())
      );

    return featured;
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
