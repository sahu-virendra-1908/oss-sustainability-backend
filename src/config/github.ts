import { env } from "./env";

export const githubConfig = {
  apiBaseUrl: "https://api.github.com",

  headers: {
    Authorization: `Bearer ${env.GITHUB_TOKEN}`,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28"
  },

  webhook: {
    secret: env.GITHUB_WEBHOOK_SECRET
  }
};
