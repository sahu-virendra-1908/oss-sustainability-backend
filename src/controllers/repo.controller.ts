import { Request, Response } from "express";

export const getRepoInfo = (req: Request, res: Response) => {
  const { owner, repo } = req.params;

  res.json({
    owner,
    repo,
    message: "Repo info endpoint working"
  });
};
