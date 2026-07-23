// Main responsibilities in this file:
// Handles request cards.
// Handles employee view.
// Handles manager view.
// Handles pickup details.
// Handles notes.
// Handles workflow buttons.
import { fmt, cls } from "../../utils/formatters";

// Shared request cards with employee cancellation and manager workflow actions.
export default function RequestList({
  title,
  requests,
  manager = false,
  act = () => {},
  onCancel = () => {},
}) {
  return (
    <section className={title ? "panel" : ""}>
      {/* Optional heading used when the list is a full panel. */}
      {title && <h2>{title}</h2>}
      <div className="cards-list">
        {/* Empty-state message when no requests match. */}
        {requests.length === 0 && <p className="muted">No records found.</p>}
        {requests.map((request) => (
          /* One detailed card for every request. */
          <article className="request-card" key={request.id}>
            <div className="request-head">
              {/* File, employee, department, and current status. */}
              <div>
                <b>
                  {request.fileNo} - {request.fileName}
                </b>
                <span>
                  {request.employeeName} • {request.department}
                </span>
              </div>
              <span className={cls(request.status)}>{request.status}</span>
            </div>
            <div className="meta-grid">
              {/* Priority and important workflow dates. */}
              <span>Priority: {request.priority}</span>
              <span>Needed: {fmt(request.neededUntil)}</span>
              <span>Requested: {fmt(request.requestedAt)}</span>
              <span>Issued: {fmt(request.issuedAt)}</span>
              <span>Returned: {fmt(request.returnedAt)}</span>
            </div>
            <p>{request.purpose}</p>
            {request.pickupPerson && (
              /* Identification details for the collector. */
              <div className="pickup-box">
                <b>Pickup person</b>
                <span>
                  {request.pickupPerson.personName} • {request.pickupPerson.nic}{" "}
                  • {request.pickupPerson.phone}
                </span>
                <span>{request.pickupPerson.department}</span>
                <small>{request.pickupPerson.note}</small>
              </div>
            )}
            {request.rejectedReason && (
              <div className="note-box">Rejected: {request.rejectedReason}</div>
            )}
            {request.returnNote && (
              <div className="note-box">Return: {request.returnNote}</div>
            )}
            <div className="actions">
              {/* Buttons change according to role and current status. */}
              {!manager && request.status === "pending" && (
                <button onClick={() => onCancel(request.id)}>Cancel</button>
              )}
              {manager && request.status === "pending" && (
                <>
                  <button
                    className="primary"
                    onClick={() => act(request.id, "approve")}
                  >
                    Approve
                  </button>
                  <button
                    className="danger-btn"
                    onClick={() => act(request.id, "reject")}
                  >
                    Reject
                  </button>
                </>
              )}
              {manager && request.status === "approved" && (
                <button
                  className="primary"
                  disabled={!request.pickupPerson}
                  onClick={() => act(request.id, "issue")}
                >
                  Issue file
                </button>
              )}
              {manager && request.status === "issued" && (
                <button
                  className="primary"
                  onClick={() => act(request.id, "return")}
                >
                  Mark returned
                </button>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
