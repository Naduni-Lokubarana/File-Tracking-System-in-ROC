// Main responsibilities in this file:
// Handles search text.
// Handles active filter.
// Handles delayed requests.
// Handles API records.
// Handles date formatting.
// Handles loading states.
import { useEffect, useState } from "react";
import { jsonFetch } from "../../api/client";
import { fmt, cls } from "../../utils/formatters";

// Searchable file-record history; requests are debounced to reduce API traffic.
export default function FileHistory({ setError }) {
  const [query, setQuery] = useState("");
  const [activeOnly, setActiveOnly] = useState(false);
  const [fileRecords, setFileRecords] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Reload history when the search or active filter changes.
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams({
          // Send the current filters and a safe result limit.
          q: query,
          active: String(activeOnly),
          limit: "150",
        });
        setFileRecords(await jsonFetch(`/file-records?${params}`));
      } catch (err) {
        // Pass loading errors to the main application.
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }, 350);
    return () => clearTimeout(timer);
  }, [query, activeOnly, setError]);

  return (
    // Display history filters and matching movement records.
    <section className="panel">
      {/* Report title, description, and filter controls. */}
      <div className="panel-head file-record-tools">
        <div>
          <h2>Legacy and current file records</h2>
          <p className="muted">
            Search by file, officer, company number, or company name.
          </p>
        </div>
        <div className="history-filters">
          {/* Search files, officers, and company information. */}
          <input
            className="compact-search"
            placeholder="Search file records"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <label className="check filter-check">
            {/* Limit results to records without a return date. */}
            <input
              type="checkbox"
              checked={activeOnly}
              onChange={(event) => setActiveOnly(event.target.checked)}
            />
            Active only
          </label>
        </div>
      </div>
      {loading && <p className="muted">Loading file records…</p>}
      {/* Scrollable table containing movement history. */}
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>File</th>
              <th>File / company</th>
              <th>Officer</th>
              <th>Issued</th>
              <th>Returned</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {/* Create one row for each returned API record. */}
            {fileRecords.map((record) => (
              <tr key={record.id}>
                <td>
                  {/* Movement identifier and file category. */}
                  #{record.id}
                  <br />
                  <small>{record.category}</small>
                </td>
                <td>
                  {/* File, company, and physical location. */}
                  <b>{record.fileNo || "-"}</b>
                  <br />
                  {record.companyName || record.companyNo || "-"}
                  <br />
                  <small>{record.location || "Location not recorded"}</small>
                </td>
                <td>
                  {/* Officer name and identifier. */}
                  {record.officerName || "-"}
                  <br />
                  <small>{record.officerId}</small>
                </td>
                <td>{fmt(record.issuedAt, true)}</td>
                <td>{fmt(record.returnedAt, true)}</td>
                <td>
                  <span className={cls(record.status)}>{record.status}</span>
                </td>
              </tr>
            ))}
            {!loading && fileRecords.length === 0 && (
              /* Empty-state row after loading finishes. */
              <tr>
                <td colSpan="6" className="muted">
                  No file records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
