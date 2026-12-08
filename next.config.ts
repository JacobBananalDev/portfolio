import type { NextConfig } from "next";
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { join } from "node:path";

function projectVersion(): string {
  if (existsSync(join(process.cwd(), ".git"))) {
    return execFileSync(
      "git",
      ["describe", "--tags", "--long", "--always", "--dirty"],
      { encoding: "utf8" },
    ).trim();
  }

  const commit = process.env.VERCEL_GIT_COMMIT_SHA;
  if (commit && /^[a-f0-9]{7,64}$/i.test(commit)) {
    console.warn("Git history is unavailable; using the Vercel commit SHA as the version.");
    return commit.slice(0, 7);
  }

  throw new Error("Cannot determine the project version: Git history and VERCEL_GIT_COMMIT_SHA are unavailable.");
}

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_APP_VERSION: projectVersion(),
  },
};

export default nextConfig;
