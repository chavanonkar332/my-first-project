const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";

export const submitReview = async (payload) => {
  const response = await fetch(`${API_BASE_URL}/reviews`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({
      message: "Review request failed.",
    }));

    throw new Error(error.message || "Review request failed.");
  }

  return response.json();
};
