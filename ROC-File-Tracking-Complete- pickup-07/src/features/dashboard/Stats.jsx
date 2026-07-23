// Main responsibilities in this file:
// Handles role labels.
// Handles statistic items.
// Handles icons.
// Handles overdue highlighting.
// Handles missing totals.
// Handles summary cards.
import Icon from "../../components/common/Icon";

// Displays role-aware workflow totals returned by the bootstrap endpoint.
export default function Stats({ stats, role }) {
  const items =
    // Use personal labels for employees and system labels for management.
    role === "employee"
      ? [
          ["Total files", "totalFiles", "files"],
          ["Available", "available", "check"],
          ["My pending", "pending", "clock"],
          ["My approved", "approved", "shield"],
          ["My issued", "issued", "out"],
          ["My overdue", "overdue", "alert"],
        ]
      : [
          ["Total files", "totalFiles", "files"],
          ["Available", "available", "check"],
          ["Pending", "pending", "clock"],
          ["Approved", "approved", "shield"],
          ["Issued", "issued", "out"],
          ["Overdue", "overdue", "alert"],
        ];

  return (
    <section className="stats-grid">
      {/* Create one summary card for every configured statistic. */}
      {items.map(([label, key, icon]) => (
        /* Apply a warning style when overdue records exist. */
        <article
          key={key}
          className={`stat stat-${key} ${key === "overdue" && stats[key] ? "danger-stat" : ""}`}
        >
          <div className="stat-icon">
            {/* Visual icon representing the statistic type. */}
            <Icon name={icon} size={21} />
          </div>
          <div className="stat-copy">
            {/* Readable label and formatted numeric value. */}
            <span>{label}</span>
            <strong>{Number(stats[key] || 0).toLocaleString()}</strong>
          </div>
        </article>
      ))}
    </section>
  );
}
