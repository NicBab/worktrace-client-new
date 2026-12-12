export function passwordError(
  password: string,
  confirmation: string,
): string | null {
  if (password.length < 12) return "Use at least 12 characters.";
  if (new TextEncoder().encode(password).length > 72)
    return "Password must not exceed 72 UTF-8 bytes.";
  if (password !== confirmation) return "Passwords do not match.";
  return null;
}
export function organizationSlug(name: string): string {
  return name
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .slice(0, 80)
    .replace(/^-+|-+$/g, "");
}
export function accountError(error: unknown, fallback: string): string {
  if (typeof error !== "object" || error === null || !("status" in error))
    return fallback;
  if (error.status === 429) return "Too many requests. Please try again later.";
  if (error.status === 409)
    return "Email or organization identifier is already registered.";
  if (error.status === "FETCH_ERROR")
    return "Unable to reach Worktrace. Check your connection.";
  return fallback;
}
