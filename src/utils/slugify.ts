/**
 * Converts a string into a URL-friendly slug.
 * Example: "Tamil Nadu" -> "tamil-nadu"
 * Example: "ABSM Adyar" -> "absm-adyar"
 */
export const slugify = (text: string): string => {
  if (!text) return "";
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "") // Remove all non-word chars (except spaces and hyphens)
    .replace(/[\s_]+/g, "-")  // Replace spaces and underscores with hyphens
    .replace(/-+/g, "-");     // Replace multiple hyphens with single hyphen
};
