import { ZodError } from "zod";

export const errorHandler = (error, _request, response, _next) => {
  if (error instanceof ZodError) {
    return response.status(400).json({
      message: "Invalid review request.",
      issues: error.flatten(),
    });
  }

  return response.status(error.statusCode || 500).json({
    message: error.message || "Internal server error.",
  });
};
