// Main responsibilities in this file:
// Handles active tab.
// Handles tab items.
// Handles buttons.
// Handles active styling.
// Handles click changes.
// Handles shared navigation.
// Controlled tab navigation; the parent owns the active tab state.
export default function Tabs({ tab, setTab, items }) {
  return (
    <nav className="tabs">
      {/* Build the navigation from the supplied item list. */}
      {items.map(([id, label]) => (
        /* Highlight and activate the selected tab. */
        <button
          key={id}
          className={tab === id ? "active" : ""}
          onClick={() => setTab(id)}
        >
          {label}
        </button>
      ))}
    </nav>
  );
}
