import dotenv from "dotenv";
dotenv.config();

export const env = {
  PORT: process.env.PORT || 4000,
  GITHUB_WEBHOOK_SECRET: process.env.GITHUB_WEBHOOK_SECRET!,
  GITHUB_TOKEN: process.env.GITHUB_TOKEN!,
  CODERABBIT_API_KEY: process.env.CODERABBIT_API_KEY!,
  AI_ENGINE_URL: process.env.AI_ENGINE_URL!
};
