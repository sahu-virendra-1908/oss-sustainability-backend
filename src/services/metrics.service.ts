import { db } from "../db";
import { logger } from "../utils/logger";

export const calculateHealthScore = (repo: string) => {
  const data = {
    repo,
    score: 78,
    risk: "Medium",
    updatedAt: new Date()
  };

  logger.info("Health score calculated", data);
  db.saveRepoHealth(data);

  return data;
};
