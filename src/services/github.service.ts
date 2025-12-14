import axios from "axios";
import { githubConfig } from "../config/github";
import { env } from "../config/env";

export const analyzePR = async (pr: any) => {
  console.log(`🔍 Sending PR #${pr.number} to AI Engine`);

  await axios.post(env.AI_ENGINE_URL, {
    repo: pr.base.repo.full_name,
    prNumber: pr.number,
    diffUrl: pr.diff_url
  });
};

export const getRepoDetails = async (owner: string, repo: string) => {
  const res = await axios.get(
    `${githubConfig.apiBaseUrl}/repos/${owner}/${repo}`,
    { headers: githubConfig.headers }
  );

  return res.data;
};
