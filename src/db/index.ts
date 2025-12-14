/**
 * DB Layer (MVP)
 * ----------------
 * Currently using in-memory storage.
 * Can be replaced with Prisma/Postgres later
 */

type RepoHealth = {
  repo: string;
  score: number;
  risk: string;
  updatedAt: Date;
};

const healthStore: RepoHealth[] = [];

export const db = {
  saveRepoHealth: (data: RepoHealth) => {
    healthStore.push(data);
    return data;
  },

  getRepoHealth: (repo: string) => {
    return healthStore.find(r => r.repo === repo);
  },

  getAllRepos: () => {
    return healthStore;
  }
};
