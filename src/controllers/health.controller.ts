import { Request, Response } from "express";
import { db } from "../db";

export const getHealth = (req: Request, res: Response) => {
  const repo = req.query.repo as string;

  if (!repo) {
    return res.status(400).json({ error: "repo query required" });
  }

  const data = db.getRepoHealth(repo);

  if (!data) {
    return res.status(404).json({ error: "No data found" });
  }

  res.json(data);
};
