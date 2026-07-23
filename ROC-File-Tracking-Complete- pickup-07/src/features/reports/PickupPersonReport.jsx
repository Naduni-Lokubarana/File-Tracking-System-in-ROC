// Main responsibilities in this file:
// Handles search filters.
// Handles report loading.
// Handles totals.
// Handles person groups.
// Handles CSV rows.
// Handles download.
import { useEffect, useMemo, useState } from "react";
import { jsonFetch } from "../../api/client";
import { fmt, cls } from "../../utils/formatters";

// Groups file movements by pickup person and exposes returned/remaining totals.
export default function PickupPersonReport({ setError }) {
  const [query, setQuery] = useState("");
  const [activeOnly, setActiveOnly] = useState(false);
  const [people, setPeople] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Reload report data when a filter changes.
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams({
          q: query,
          active: String(activeOnly),
        });
        setPeople(await jsonFetch(`/pickup-person-report?${params}`));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [query, activeOnly, setError]);

  const totals = people.reduce(
    // Add each person's totals to the report summary.
    (sum, person) => ({
      picked: sum.picked + Number(person.totalPicked || 0),
      returned: sum.returned + Number(person.returned || 0),
      remaining: sum.remaining + Number(person.remaining || 0),
    }),
    { picked: 0, returned: 0, remaining: 0 },
  );

  function downloadCsv() {
    // Build a spreadsheet-friendly report.
    const rows = [
      [
        "Pickup Person",
        "NIC / ID",
        "Phone",
        "Department",
        "File No",
        "File Name",
        "Requested By",
        "Issued At",
        "Returned At",
        "Status",
      ],
    ];
    people.forEach((person) => {
      // Add every related file as a separate CSV row.
      person.files.forEach((file) =>
        rows.push([
          person.personName,
          person.nic,
          person.phone,
          person.department,
          file.fileNo,
          file.fileName,
          file.employeeName,
          file.issuedAt ? new Date(file.issuedAt).toLocaleString("en-LK") : "",
          file.returnedAt
            ? new Date(file.returnedAt).toLocaleString("en-LK")
            : "",
          file.status,
        ]),
      );
    });
    const csv = rows
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replaceAll('"', '""')}"`)
          .join(","),
      )
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `pickup-person-report-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    // Display filters, totals, people, and their files.
    <section className="panel">
      {/* Report heading, search, filter, and download controls. */}
      <div className="panel-head file-record-tools">
        <div>
          <h2>Pickup person file report</h2>
          <p className="muted">
            See how many files each person picked up, returned, and still has
            remaining.
          </p>
        </div>
        <div className="history-filters">
          {/* Search person, contact, department, or file details. */}
          <input
            className="compact-search"
            placeholder="Search name, NIC, phone, department, or file"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <label className="check filter-check">
            {/* Show only people who still hold files. */}
            <input
              type="checkbox"
              checked={activeOnly}
              onChange={(event) => setActiveOnly(event.target.checked)}
            />
            Remaining only
          </label>
          {/* Disable CSV download when the report has no rows. */}
          <button
            className="primary"
            onClick={downloadCsv}
            disabled={!people.length}
          >
            Download CSV report
          </button>
        </div>
      </div>

      <div className="report-summary">
        {/* Overall people, picked, returned, and remaining totals. */}
        <article>
          <span>Pickup people</span>
          <strong>{people.length}</strong>
        </article>
        <article>
          <span>Total picked</span>
          <strong>{totals.picked}</strong>
        </article>
        <article>
          <span>Total returned</span>
          <strong>{totals.returned}</strong>
        </article>
        <article>
          <span>Total remaining</span>
          <strong>{totals.remaining}</strong>
        </article>
      </div>

      {loading && <p className="muted">Loading pickup-person report…</p>}
      {/* Empty state shown only after loading completes. */}
      {!loading && !people.length && (
        <p className="muted">No issued pickup records found.</p>
      )}
      <div className="cards-list">
        {/* One expandable-style report card per pickup person. */}
        {people.map((person) => (
          <article className="request-card" key={person.id}>
            <div className="request-head">
              {/* Person identity, contacts, and summary counts. */}
              <div>
                <b>{person.personName}</b>
                <span>
                  {person.nic || "No NIC"} • {person.phone || "No phone"} •{" "}
                  {person.department || "No department"}
                </span>
              </div>
              <div className="person-counts">
                <span className="status borrowed">
                  Picked: {person.totalPicked}
                </span>
                <span className="status returned">
                  Returned: {person.returned}
                </span>
                <span
                  className={
                    person.remaining ? "status issued" : "status available"
                  }
                >
                  Remaining: {person.remaining}
                </span>
              </div>
            </div>
            <div className="table-wrap pickup-files-table">
              {/* All files collected by this person. */}
              <table>
                <thead>
                  <tr>
                    <th>File</th>
                    <th>Requested by</th>
                    <th>Issued</th>
                    <th>Returned</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {person.files.map((file) => (
                    <tr key={file.requestId}>
                      <td>
                        <b>{file.fileNo}</b>
                        <br />
                        <small>{file.fileName}</small>
                      </td>
                      <td>{file.employeeName}</td>
                      <td>{fmt(file.issuedAt, true)}</td>
                      <td>{fmt(file.returnedAt, true)}</td>
                      <td>
                        <span className={cls(file.status)}>{file.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
