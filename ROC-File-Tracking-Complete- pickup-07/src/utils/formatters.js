// Main responsibilities in this file:
// Handles empty dates.
// Handles Sri Lankan dates.
// Handles optional time.
// Handles status text.
// Handles CSS classes.
// Handles consistent display.
// Format database timestamps consistently for Sri Lankan users.
export function fmt(value, includeTime = false) {
  if (!value) return "-";
  const options = includeTime
    ? {
        year: "numeric",
        month: "short",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
      }
    : { year: "numeric", month: "short", day: "2-digit" };
  return new Intl.DateTimeFormat("en-LK", options).format(new Date(value));
}

// Convert a workflow status into the CSS classes used by status pills.
export function cls(status) {
  return `status ${String(status || "").toLowerCase()}`;
}
