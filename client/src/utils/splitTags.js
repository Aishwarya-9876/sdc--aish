export const splitTags = (value = "") =>
  value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
