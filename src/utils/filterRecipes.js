/**
 * Filter an array of recipe objects by a text query.
 * Matches case-insensitively against `title`, `description`, and each `tag`.
 * Returns all recipes unchanged (shallow copy) when `query` is empty or whitespace.
 *
 * @param {Array<Object>} recipes - Array of recipe objects.
 * @param {string} query - Search query string.
 * @returns {Array<Object>} New array containing matching recipes.
 */
export function filterRecipes(recipes, query) {
  if (!query || String(query).trim() === "")
    return Array.isArray(recipes) ? recipes.slice() : [];
  const q = String(query).trim().toLowerCase();
  return (Array.isArray(recipes) ? recipes : []).filter((r) => {
    const title = r && r.title ? String(r.title).toLowerCase() : "";
    const description =
      r && r.description ? String(r.description).toLowerCase() : "";
    const tags = Array.isArray(r && r.tags)
      ? r.tags.join(" ").toLowerCase()
      : "";
    return title.includes(q) || description.includes(q) || tags.includes(q);
  });
}
