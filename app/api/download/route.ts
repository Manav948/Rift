import { NextResponse } from "next/server";

const LATEST_RELEASE_API = "https://api.github.com/repos/dipesht16/Rift/releases/latest";
const LATEST_RELEASE_PAGE = "https://github.com/dipesht16/Rift/releases/latest";

type GitHubAsset = {
  name?: string;
  browser_download_url?: string;
};

type GitHubRelease = {
  assets?: GitHubAsset[];
};

export async function GET() {
  try {
    const response = await fetch(LATEST_RELEASE_API, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "rift-website",
      },
      next: { revalidate: 300 },
    });

    if (response.ok) {
      const release = (await response.json()) as GitHubRelease;
      const assets = release.assets ?? [];

      const universalAsset =
        assets.find(
          (asset) =>
            asset.name?.toLowerCase().includes("universal") &&
            asset.name?.toLowerCase().endsWith(".apk") &&
            asset.browser_download_url,
        ) ??
        assets.find(
          (asset) =>
            asset.name?.toLowerCase().endsWith(".apk") &&
            asset.browser_download_url,
        );

      if (universalAsset?.browser_download_url) {
        return NextResponse.redirect(universalAsset.browser_download_url, 302);
      }
    }
  } catch {
    // Fall back to the version-less latest release page if GitHub API is unavailable
  }

  return NextResponse.redirect(LATEST_RELEASE_PAGE, 302);
}
