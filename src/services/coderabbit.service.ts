import axios from "axios";
import { coderabbitConfig } from "../config/coderabbit";

export const runCodeRabbit = async (pr: any) => {
  console.log(`🐰 CodeRabbit reviewing PR #${pr.number}`);

  // Example API call structure
  // (mocked for hackathon-safe demo)
  try {
    await axios.post(
      `${coderabbitConfig.apiBaseUrl}/review`,
      {
        repo: pr.base.repo.full_name,
        prNumber: pr.number,
        rules: coderabbitConfig.reviewRules
      },
      {
        headers: coderabbitConfig.headers
      }
    );
  } catch (err) {
    console.warn("CodeRabbit API skipped (demo mode)");
  }
};
