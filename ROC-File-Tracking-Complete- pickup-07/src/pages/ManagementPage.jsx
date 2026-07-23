// Main responsibilities in this file:
// Handles management tabs.
// Handles request actions.
// Handles new files.
// Handles new users.
// Handles reports.
// Handles audit logs.
import { useState } from "react";
import { jsonFetch } from "../api/client";
import Tabs from "../components/common/Tabs";
import Badge from "../components/common/Badge";
import FileCatalog from "../features/files/FileCatalog";
import RequestList from "../features/requests/RequestList";
import PickupPersonReport from "../features/reports/PickupPersonReport";
import FileHistory from "../features/reports/FileHistory";
import { fmt } from "../utils/formatters";

// Record-room workspace for approvals, returns, users, files, and reports.
export default function Management({
  data,
  user,
  refresh,
  setError,
  setNotice,
}) {
  const [tab, setTab] = useState("requests");
  const [query, setQuery] = useState("");
  const [newFile, setNewFile] = useState({
    fileNo: "",
    companyNo: "",
    companyName: "",
    category: "",
    location: "",
  });
  const [newUser, setNewUser] = useState({
    name: "",
    username: "",
    password: "",
    role: "employee",
    department: "",
    email: "",
  });

  const requests = data.requests.filter((request) =>
    // Match the search text against the main request fields.
    `${request.fileNo} ${request.fileName} ${request.employeeName} ${request.status}`
      .toLowerCase()
      .includes(query.toLowerCase()),
  );

  async function act(id, action) {
    // Send the selected workflow action to the backend.
    setError("");
    const payload = { action };
    if (action === "reject")
      payload.reason = window.prompt("Reason for rejection?") || "";
    if (action === "return")
      payload.returnNote = window.prompt("Return note?") || "";
    try {
      await jsonFetch(`/requests/${id}`, {
        method: "PATCH",
        body: JSON.stringify(payload),
      });
      setNotice(`${action[0].toUpperCase()}${action.slice(1)} saved.`);
      refresh();
    } catch (err) {
      setError(err.message);
    }
  }

  async function addFile(event) {
    // Create a new record-room file.
    event.preventDefault();
    setError("");
    try {
      await jsonFetch("/files", {
        method: "POST",
        body: JSON.stringify(newFile),
      });
      setNewFile({
        fileNo: "",
        companyNo: "",
        companyName: "",
        category: "",
        location: "",
      });
      setNotice("File added successfully.");
      refresh();
    } catch (err) {
      setError(err.message);
    }
  }

  async function addUser(event) {
    // Create a new employee or management account.
    event.preventDefault();
    setError("");
    try {
      await jsonFetch("/users", {
        method: "POST",
        body: JSON.stringify(newUser),
      });
      setNewUser({
        name: "",
        username: "",
        password: "",
        role: "employee",
        department: "",
        email: "",
      });
      setNotice("User created successfully.");
      refresh();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    // Show content for the currently selected management tab.
    <div>
      {/* Navigation for every management page section. */}
      <Tabs
        tab={tab}
        setTab={setTab}
        items={[
          ["requests", "Requests"],
          ["history", "File History"],
          ["pickupReport", "Pickup Person Report"],
          ["files", "Add File"],
          ["users", "Add User"],
          ["audit", "Audit Log"],
        ]}
      />

      {tab === "requests" && (
        /* Request search, review, and workflow actions. */
        <section className="panel">
          <div className="panel-head">
            <h2>Borrow requests</h2>
            <input
              className="compact-search"
              placeholder="Search requests"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
          <RequestList title="" requests={requests} manager act={act} />
        </section>
      )}

      {tab === "history" && <FileHistory setError={setError} />}

      {/* File totals grouped by the person who collected them. */}
      {tab === "pickupReport" && <PickupPersonReport setError={setError} />}

      {tab === "files" && (
        /* New-file form and existing file catalog. */
        <section className="dashboard-grid">
          <section className="panel">
            <h2>Add new file</h2>
            <form className="form-grid" onSubmit={addFile}>
              {/* Collect all information required for a new file. */}
              <label>
                {/* Enter the number printed on the physical file. */}
                File number
                <input
                  value={newFile.fileNo}
                  onChange={(event) =>
                    setNewFile({ ...newFile, fileNo: event.target.value })
                  }
                  required
                />
              </label>
              <label>
                {/* Enter the registration number of the related company. */}
                Company number
                <input
                  value={newFile.companyNo}
                  onChange={(event) =>
                    setNewFile({ ...newFile, companyNo: event.target.value })
                  }
                  required
                />
              </label>
              <label>
                {/* Enter the registered company name. */}
                Company name
                <input
                  value={newFile.companyName}
                  onChange={(event) =>
                    setNewFile({ ...newFile, companyName: event.target.value })
                  }
                  required
                />
              </label>
              <label>
                {/* Enter the file classification or category. */}
                Category
                <input
                  value={newFile.category}
                  onChange={(event) =>
                    setNewFile({ ...newFile, category: event.target.value })
                  }
                  required
                />
              </label>
              <label>
                {/* Enter the rack or shelf where the file is stored. */}
                Rack / shelf location
                <input
                  value={newFile.location}
                  onChange={(event) =>
                    setNewFile({ ...newFile, location: event.target.value })
                  }
                  required
                />
              </label>
              <button className="primary">Add file</button>
              {/* Submitting creates the new file in the database. */}
            </form>
          </section>
          <FileCatalog files={data.files} />
        </section>
      )}

      {tab === "users" && (
        /* Account creation form and existing user list. */
        <section className="dashboard-grid">
          <section className="panel">
            <h2>Create login user</h2>
            <form className="form-grid" onSubmit={addUser}>
              {/* Collect login, department, email, and role details. */}
              <label>
                {/* Enter the name displayed throughout the system. */}
                Full name
                <input
                  value={newUser.name}
                  onChange={(event) =>
                    setNewUser({ ...newUser, name: event.target.value })
                  }
                  required
                />
              </label>
              <label>
                {/* Enter the unique username used to sign in. */}
                Username
                <input
                  value={newUser.username}
                  onChange={(event) =>
                    setNewUser({ ...newUser, username: event.target.value })
                  }
                  required
                />
              </label>
              <label>
                {/* Create the user's initial login password. */}
                Password
                <input
                  type="password"
                  minLength="4"
                  value={newUser.password}
                  onChange={(event) =>
                    setNewUser({ ...newUser, password: event.target.value })
                  }
                  required
                />
              </label>
              <label>
                {/* Record the department where the user works. */}
                Department
                <input
                  value={newUser.department}
                  onChange={(event) =>
                    setNewUser({ ...newUser, department: event.target.value })
                  }
                  required
                />
              </label>
              <label>
                {/* Record an optional email address. */}
                Email
                <input
                  type="email"
                  value={newUser.email}
                  onChange={(event) =>
                    setNewUser({ ...newUser, email: event.target.value })
                  }
                />
              </label>
              <label>
                {/* Choose the permissions assigned to this account. */}
                Role
                <select
                  value={newUser.role}
                  onChange={(event) =>
                    setNewUser({ ...newUser, role: event.target.value })
                  }
                >
                  <option value="employee">Employee</option>
                  <option value="management">Management</option>
                </select>
              </label>
              <button className="primary">Create user</button>
              {/* Submitting creates both the login and profile records. */}
            </form>
          </section>
          <section className="panel">
            {/* List every current user and assigned role. */}
            <h2>Users</h2>
            <div className="table-wrap">
              <table>
                <tbody>
                  {/* Display the name, username, department, and role. */}
                  {data.users.map((existingUser) => (
                    <tr key={existingUser.id}>
                      <td>
                        <b>{existingUser.name}</b>
                        <br />
                        <small>{existingUser.username}</small>
                      </td>
                      <td>{existingUser.department}</td>
                      <td>
                        <Badge text={existingUser.role} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </section>
      )}

      {tab === "audit" && (
        /* Read-only history of important system actions. */
        <section className="panel">
          <h2>Audit log</h2>
          <div className="table-wrap">
            <table>
              <thead>
                {/* Audit columns describe when, who, and what changed. */}
                <tr>
                  <th>Date and time</th>
                  <th>User</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {/* Create one table row for every audit entry. */}
                {data.auditLogs.map((log) => (
                  /* Display one saved system activity. */
                  <tr key={log.id}>
                    <td>{fmt(log.created_at, true)}</td>
                    <td>{log.user || "System"}</td>
                    <td>{log.action}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
