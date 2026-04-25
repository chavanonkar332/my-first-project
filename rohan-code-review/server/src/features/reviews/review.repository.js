import { isDatabaseReady } from "../../config/database.js";
import { ReviewSession } from "../../models/ReviewSession.js";

export const persistReviewSession = async (payload) => {
  if (!isDatabaseReady()) {
    return null;
  }

  try {
    const document = await ReviewSession.create(payload);

    return {
      id: document.id,
    };
  } catch (error) {
    console.error("Unable to persist review session:", error.message);
    return null;
  }
};
