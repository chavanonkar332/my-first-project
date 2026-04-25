import mongoose from "mongoose";

const reviewSessionSchema = new mongoose.Schema(
  {
    request: { type: mongoose.Schema.Types.Mixed, required: true },
    response: { type: mongoose.Schema.Types.Mixed, required: true },
    metrics: { type: mongoose.Schema.Types.Mixed, required: true },
  },
  {
    timestamps: true,
  },
);

export const ReviewSession = mongoose.models.ReviewSession
  ? mongoose.model("ReviewSession")
  : mongoose.model("ReviewSession", reviewSessionSchema);
