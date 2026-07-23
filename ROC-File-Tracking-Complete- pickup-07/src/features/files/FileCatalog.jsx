// Main responsibilities in this file:
// Handles optional search.
// Handles file rows.
// Handles company details.
// Handles location.
// Handles status.
// Handles availability.
import { fmt, cls } from "../../utils/formatters";

// Read-only file inventory table with optional parent-controlled searching.
export default function FileCatalog({ files, search, setSearch }) {
  const searchable = typeof setSearch === "function";
  return (
    <section className="panel catalog-section">
      {/* Catalog heading and optional search control. */}
      <div className="panel-head">
        <div>
          <h2>File catalog</h2>
          <p className="muted">
            Showing up to 200 matching files from PostgreSQL.
          </p>
        </div>
        {searchable && (
          /* Parent-controlled catalog search field. */
          <input
            className="compact-search"
            placeholder="File, company, or rack"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        )}
      </div>
      <div className="table-wrap">
        {/* Scrollable table of matching files. */}
        <table>
          <thead>
            <tr>
              <th>File</th>
              <th>Category</th>
              <th>Location</th>
              <th>Status</th>
              <th>Availability</th>
            </tr>
          </thead>
          <tbody>
            {/* Create one row for each catalog file. */}
            {files.map((file) => (
              <tr key={file.id}>
                <td>
                  {/* File number, name, and description. */}
                  <b>{file.fileNo}</b>
                  <br />
                  {file.name}
                  <br />
                  <small>{file.description}</small>
                </td>
                <td>{file.category || "-"}</td>
                <td>{file.location}</td>
                <td>
                  {/* Current styled availability status. */}
                  <span className={cls(file.status)}>{file.status}</span>
                </td>
                <td>
                  {/* Borrower and relevant movement date when unavailable. */}
                  {file.borrowedBy ? (
                    <span className="borrow-note">
                      {file.borrowedBy}
                      <br />
                      {file.expectedReturn
                        ? `Expected: ${fmt(file.expectedReturn)}`
                        : `Issued: ${fmt(file.borrowedSince)}`}
                      <br />
                      <small>{file.availabilitySource}</small>
                    </span>
                  ) : file.status === "available" ? (
                    "Ready to request"
                  ) : (
                    "Not currently available"
                  )}
                </td>
              </tr>
            ))}
            {files.length === 0 && (
              /* Friendly empty result message. */
              <tr>
                <td colSpan="5" className="muted">
                  No files found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
