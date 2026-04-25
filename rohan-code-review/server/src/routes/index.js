import { Router } from "express";
import { isDatabaseReady } from "../config/database.js";
import { env } from "../config/env.js";
import { reviewRouter } from "../features/reviews/review.routes.js";

const apiRouter = Router();

apiRouter.get("/health", (_request, response) => {
  response.json({
    status: "ok",
    database: isDatabaseReady(),
    aiProviderConfigured: Boolean(env.groqApiKey),
  });
});

apiRouter.use("/reviews", reviewRouter);

export { apiRouter };
