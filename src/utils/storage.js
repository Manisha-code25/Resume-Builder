// Recover gracefully from malformed JSON or unexpected stored data types.
export function load() {
  try {
    const value = JSON.parse(localStorage.getItem("resume-draft"));
    if (!value || typeof value !== "object" || Array.isArray(value)) return {};
    return Object.fromEntries(
      Object.entries(value).filter(([, entry]) => typeof entry === "string"),
    );
  } catch {
    return {};
  }
}
