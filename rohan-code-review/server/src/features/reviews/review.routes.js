import { Router } from "express";
import { createReview } from "./review.controller.js";

const reviewRouter = Router();

reviewRouter.post("/", createReview);

export { reviewRouter };
