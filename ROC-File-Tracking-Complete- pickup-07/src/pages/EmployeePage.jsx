// Main responsibilities in this file:
// Handles employee tabs.
// Handles file search.
// Handles requests.
// Handles pickup details.
// Handles cancellation.
// Handles data refresh.
import { useEffect, useMemo, useState } from "react";
import { jsonFetch } from "../api/client";
import Tabs from "../components/common/Tabs";
import FileCatalog from "../features/files/FileCatalog";
import RequestList from "../features/requests/RequestList";

// Employee workspace for searching files, requesting them, and recording pickup.
export default function Employee({ data, user, refresh, setError, setNotice }) {
  const [tab, setTab] = useState("request");
  const [search, setSearch] = useState("");
  const [catalogFiles, setCatalogFiles] = useState(data.files);
  const [form, setForm] = useState({
    fileId: "",
    priority: "Normal",
    purpose: "",
    neededUntil: "",
  });
  const [pickup, setPickup] = useState({
    requestId: "",
    personName: "",
    nic: "",
    phone: "",
    department: "",
    note: "",
  });

  const myRequests = data.requests.filter(
    (request) => request.employeeId === user.id,
  );
  const files = catalogFiles;

  useEffect(() => {
    // Delay searching until the employee stops typing.
    const timer = setTimeout(async () => {
      try {
        setCatalogFiles(
          await jsonFetch(`/files?q=${encodeURIComponent(search)}&limit=200`),
        );
      } catch (err) {
        if (err.status !== 401) setError(err.message);
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [search, data.files, setError]);

  async function submitRequest(event) {
    // Stop the browser from reloading the page.
    event.preventDefault();
    setError("");
    try {
      await jsonFetch("/requests", {
        method: "POST",
        body: JSON.stringify(form),
      });
      setForm({ fileId: "", priority: "Normal", purpose: "", neededUntil: "" });
      setNotice("Request submitted successfully.");
      refresh();
    } catch (err) {
      setError(err.message);
    }
  }

  async function savePickup(event) {
    // Save the selected pickup person's information.
    event.preventDefault();
    setError("");
    try {
      await jsonFetch(`/requests/${pickup.requestId}`, {
        method: "PATCH",
        body: JSON.stringify({ action: "pickup", pickupPerson: pickup }),
      });
      setPickup({
        requestId: "",
        personName: "",
        nic: "",
        phone: "",
        department: "",
        note: "",
      });
      setNotice("Pickup person details saved.");
      refresh();
    } catch (err) {
      setError(err.message);
    }
  }

  async function cancel(id) {
    // Cancel only the selected employee request.
    setError("");
    try {
      await jsonFetch(`/requests/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ action: "cancel" }),
      });
      setNotice("Request cancelled.");
      refresh();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    // Show content for the currently selected employee tab.
    <div>
      {/* Navigation for every employee page section. */}
      <Tabs
        tab={tab}
        setTab={setTab}
        items={[
          ["request", "Request File"],
          ["pickup", "Pickup Details"],
          ["mine", "My Requests"],
          ["catalog", "File Catalog"],
        ]}
      />

      {tab === "request" && (
        /* Request form and searchable file catalog. */
        <section className="dashboard-grid">
          <section className="panel">
            <h2>Request a file</h2>
            <p className="muted">
              Use the catalog search to narrow the file list before selecting.
            </p>
            <form className="form-grid" onSubmit={submitRequest}>
              {/* Collect file, priority, date, and purpose. */}
              <label>
                {/* Choose the required file from available catalog records. */}
                File
                <select
                  value={form.fileId}
                  onChange={(event) =>
                    setForm({ ...form, fileId: event.target.value })
                  }
                  required
                >
                  <option value="">Select an available file</option>
                  {files.map((file) => (
                    <option
                      key={file.id}
                      value={file.id}
                      disabled={file.status !== "available"}
                    >
                      {file.fileNo} - {file.name} ({file.status})
                    </option>
                  ))}
                </select>
              </label>
              <label>
                {/* Set the importance of the request. */}
                Priority
                <select
                  value={form.priority}
                  onChange={(event) =>
                    setForm({ ...form, priority: event.target.value })
                  }
                >
                  <option>Low</option>
                  <option>Normal</option>
                  <option>Urgent</option>
                </select>
              </label>
              <label>
                {/* Select the expected date for returning the file. */}
                Needed until
                <input
                  type="date"
                  value={form.neededUntil}
                  min={new Date().toISOString().slice(0, 10)}
                  onChange={(event) =>
                    setForm({ ...form, neededUntil: event.target.value })
                  }
                />
              </label>
              <label>
                {/* Explain the business reason for borrowing the file. */}
                Purpose
                <textarea
                  value={form.purpose}
                  onChange={(event) =>
                    setForm({ ...form, purpose: event.target.value })
                  }
                  required
                />
              </label>
              <button className="primary">Send request</button>
              {/* Submitting sends the request for management review. */}
            </form>
          </section>
          <FileCatalog files={files} search={search} setSearch={setSearch} />
        </section>
      )}

      {tab === "pickup" && (
        /* Pickup-person form for approved requests. */
        <section className="panel">
          <h2>Send pickup person details</h2>
          <form className="form-grid two" onSubmit={savePickup}>
            {/* Collect identification and contact details. */}
            <label className="full">
              {/* Choose the approved request that will be collected. */}
              Approved request
              <select
                value={pickup.requestId}
                onChange={(event) =>
                  setPickup({ ...pickup, requestId: event.target.value })
                }
                required
              >
                <option value="">Select approved request</option>
                {myRequests
                  .filter((request) => request.status === "approved")
                  .map((request) => (
                    <option key={request.id} value={request.id}>
                      {request.fileNo} - {request.fileName}
                    </option>
                  ))}
              </select>
            </label>
            <label>
              {/* Enter the full name of the person collecting the file. */}
              Pickup person name
              <input
                value={pickup.personName}
                onChange={(event) =>
                  setPickup({ ...pickup, personName: event.target.value })
                }
                required
              />
            </label>
            <label>
              {/* Enter the collector's NIC or staff identifier. */}
              NIC / ID
              <input
                value={pickup.nic}
                onChange={(event) =>
                  setPickup({ ...pickup, nic: event.target.value })
                }
                required
              />
            </label>
            <label>
              {/* Enter a contact number for the collector. */}
              Phone
              <input
                value={pickup.phone}
                onChange={(event) =>
                  setPickup({ ...pickup, phone: event.target.value })
                }
                required
              />
            </label>
            <label>
              {/* Enter the collector's department. */}
              Department
              <input
                value={pickup.department}
                onChange={(event) =>
                  setPickup({ ...pickup, department: event.target.value })
                }
              />
            </label>
            <label className="full">
              {/* Add any extra information about the collection. */}
              Note
              <textarea
                value={pickup.note}
                onChange={(event) =>
                  setPickup({ ...pickup, note: event.target.value })
                }
              />
            </label>
            <button className="primary">Save details</button>
            {/* Submitting attaches pickup details to the approved request. */}
          </form>
        </section>
      )}

      {tab === "mine" && (
        /* Current employee's request history and cancellation action. */
        <RequestList
          title="My requests"
          requests={myRequests}
          onCancel={cancel}
        />
      )}
      {tab === "catalog" && (
        /* Complete catalog with search support. */
        <FileCatalog files={files} search={search} setSearch={setSearch} />
      )}
    </div>
  );
}
