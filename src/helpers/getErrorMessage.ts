export function getErrorMessage(data: unknown): string | null {
  if (
    typeof data === "object" &&
    data !== null &&
    "message" in data
  ) {
    return String((data as { message: string }).message);
  }
  return null;
}
