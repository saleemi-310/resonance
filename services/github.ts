// services/github.ts

interface GithubRepo {
  language: string | null;
  stargazers_count: number;
}

export interface GithubSignals {
  discipline: number;
  chaos: number;
  energy: number;
  topLanguages: string[];
  repoCount: number;
  isEmpty: boolean;
}

export async function extractGithubSignals(
  username: string
): Promise<GithubSignals | null> {
  try {
    const response = await fetch(
      `https://api.github.com/users/${username}/repos?per_page=100&sort=pushed`,
      {
        headers: {
          Accept: "application/vnd.github+json",
        },

        // Cache for 1 hour to prevent GitHub rate limit bans during demos
        next: { revalidate: 3600 },
      }
    );

    // Rate limit handling
    if (response.status === 403) {
      console.error("GitHub API rate limit exceeded");

      return {
        discipline: 5,
        chaos: 80,
        energy: 5,
        topLanguages: ["Rate Limited"],
        repoCount: 0,
        isEmpty: true,
      };
    }

    if (!response.ok) {
      console.error("GitHub API error:", response.statusText);
      return null;
    }

    const repos: GithubRepo[] = await response.json();

    const repoCount = repos.length;

    // Empty account protection
    if (repoCount === 0) {
      return {
        discipline: 10,
        chaos: 50,
        energy: 5,
        topLanguages: ["Markdown (Probably)"],
        repoCount: 0,
        isEmpty: true,
      };
    }

    const languages = new Set<string>();

    let totalStars = 0;

    repos.forEach((repo) => {
      if (repo.language) {
        languages.add(repo.language);
      }

      totalStars += repo.stargazers_count;
    });

    const languageCount = languages.size;

    // Signal calculations
    const chaosScore = Math.min(
      Math.round((languageCount / 10) * 100),
      100
    );

    const disciplineScore = Math.max(100 - chaosScore, 10);

    const energyScore = Math.min(
      Math.round(repoCount * 2 + totalStars),
      100
    );

    return {
      discipline: disciplineScore,
      chaos: chaosScore || 10,
      energy: energyScore || 10,
      topLanguages: Array.from(languages).slice(0, 3),
      repoCount,
      isEmpty: false,
    };
  } catch (error) {
    console.error("Failed to extract GitHub signals:", error);

    return null;
  }
}