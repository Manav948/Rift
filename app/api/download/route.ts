import { NextResponse } from "next/server";

const LATEST_RELEASE_API = "https://api.github.com/repos/dipesht16/Rift/releases/latest";
const FALLBACK_UNIVERSAL_APK =
  "https://github.com/dipesht16/Rift/releases/download/v2.1.5/Rift-v2.1.5-universal.apk";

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
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: 3600 },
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
    // Fall through to latest known universal APK
  }

  return NextResponse.redirect(FALLBACK_UNIVERSAL_APK, 302);
}

