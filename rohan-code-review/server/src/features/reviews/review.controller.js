import { reviewRequestSchema } from "./review.schemas.js";
import { reviewCode } from "./review.service.js";

export const createReview = async (request, response, next) => {
  try {
    const payload = reviewRequestSchema.parse(request.body);
    const review = await reviewCode(payload);

    response.json(review);
  } catch (error) {
    next(error);
  }
};
