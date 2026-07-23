// Main responsibilities in this file:
// Handles badge text.
// Handles shared styling.
// Handles role labels.
// Handles short categories.
// Handles reusable output.
// Handles stateless display.
// Small reusable label for roles and other short categories.
export default function Badge({ text }) {
  return <span className="badge">{text}</span>;
}
