import { Router } from "express";
import { handlePullRequest } from "./pullRequest";
import verifyWebhook from "../middlewares/verifyWebhook";

const router = Router();

router.post("/github", verifyWebhook, handlePullRequest);

export default router;
