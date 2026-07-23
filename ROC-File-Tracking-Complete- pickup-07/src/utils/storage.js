// Main responsibilities in this file:
// Handles saved users.
// Handles invalid JSON.
// Handles login tokens.
// Handles user details.
// Handles logout cleanup.
// Handles storage keys.
// Session helpers keep localStorage keys consistent across login and logout.
export function readSavedUser() {
  try {
    return JSON.parse(localStorage.getItem("roc_user") || "null");
  } catch {
    return null;
  }
}
export function saveSession(token, user) {
  localStorage.setItem("roc_token", token);
  localStorage.setItem("roc_user", JSON.stringify(user));
}
export function clearSession() {
  localStorage.removeItem("roc_token");
  localStorage.removeItem("roc_user");
}
