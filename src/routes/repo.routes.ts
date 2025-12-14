import { Router } from "express";
import { getRepoInfo } from "../controllers/repo.controller";

const router = Router();

router.get("/:owner/:repo", getRepoInfo);

export default router;
