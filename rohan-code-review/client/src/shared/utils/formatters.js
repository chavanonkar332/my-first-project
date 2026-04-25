export const formatModeLabel = (mode) => {
  if (!mode) {
    return "Unavailable";
  }

  return mode
    .split(/[-_]/)
    .map((segment) => segment.charAt(0).toUpperCase() + segment.slice(1))
    .join(" ");
};
