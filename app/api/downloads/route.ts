import { NextResponse } from "next/server";

const RELEASES_API =
  "https://api.github.com/repos/dipesht16/Rift/releases?per_page=100";

type GitHubAsset = {
  name?: string;
  download_count?: number;
};

type GitHubRelease = {
  tag_name?: string;
  draft?: boolean;
  assets?: GitHubAsset[];
};

export async function GET() {
  try {
    const response = await fetch(RELEASES_API, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "rift-website",
      },
      next: { revalidate: 300 },
    });

    if (!response.ok) {
      return NextResponse.json(
        { total: null, latestTag: null },
        { status: 503 },
      );
    }

    const releases = (await response.json()) as GitHubRelease[];
    let total = 0;
    let latestTag: string | null = null;

    for (const release of releases) {
      if (release.draft) continue;
      if (!latestTag && release.tag_name) latestTag = release.tag_name;

      for (const asset of release.assets ?? []) {
        if (typeof asset.download_count === "number") {
          total += asset.download_count;
        }
      }
    }

    return NextResponse.json(
      { total, latestTag },
      {
        headers: {
          "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
        },
      },
    );
  } catch {
    return NextResponse.json(
      { total: null, latestTag: null },
      { status: 503 },
    );
  }
}

