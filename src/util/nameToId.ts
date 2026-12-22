/**
 * Convert a readable English name to ASCII-only non-spaced ID string
 * NOTE: names might vary with localizations, but ID shouldn't. probably.
 * @example "Winter Tartan Cotton Plaid" => "winter-tartan-cotton-plaid"
 */
export const nameToId = (name: string) => {
  return name
    .toLocaleLowerCase()
    .normalize("NFD")
    .replace(/[^a-z0-9 ]/g, "")
    .split(/[^a-z0-9]+/gi)
    .filter((a) => a)
    .join("-");
};
