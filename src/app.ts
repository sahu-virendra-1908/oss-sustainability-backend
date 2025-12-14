import express from "express";
import cors from "cors";

import webhookRouter from "./webhooks";
import healthRoutes from "./routes/health.routes";
import repoRoutes from "./routes/repo.routes";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/webhooks", webhookRouter);
app.use("/api/health", healthRoutes);
app.use("/api/repos", repoRoutes);

export default app;
