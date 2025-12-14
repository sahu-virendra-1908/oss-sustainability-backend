import { Request, Response } from "express";
import { runCodeRabbit } from "../services/coderabbit.service";
import { analyzePR } from "../services/github.service";

export const handlePullRequest = async (req: Request, res: Response) => {
  const event = req.headers["x-github-event"];

  if (event !== "pull_request") return res.sendStatus(200);

  const pr = req.body.pull_request;

  await runCodeRabbit(pr);
  await analyzePR(pr);

  res.sendStatus(200);
};
