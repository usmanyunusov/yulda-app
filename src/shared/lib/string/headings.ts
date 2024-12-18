export function yuldaTitle(page: string, unreadCountLabel?: string) {
  const unreadPrefix = unreadCountLabel ? `(${unreadCountLabel}) ` : "";
  return `${unreadPrefix}${page} — Yulda`;
}
