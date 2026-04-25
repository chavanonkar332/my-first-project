import mongoose from "mongoose";
import { env } from "./env.js";

let warnedAboutMissingDatabase = false;

export const connectDatabase = async () => {
  if (!env.mongodbUri) {
    if (!warnedAboutMissingDatabase) {
      warnedAboutMissingDatabase = true;
      console.warn("MONGODB_URI is not set. Review persistence is disabled.");
    }

    return false;
  }

  try {
    await mongoose.connect(env.mongodbUri);
    return true;
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    return false;
  }
};

export const isDatabaseReady = () => mongoose.connection.readyState === 1;
