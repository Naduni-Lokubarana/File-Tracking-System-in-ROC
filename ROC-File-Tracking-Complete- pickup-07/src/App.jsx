// Main responsibilities in this file:
// Handles application state.
// Handles login.
// Handles dashboard loading.
// Handles role pages.
// Handles messages.
// Handles account settings.
import { useEffect, useState } from "react";
import "./App.css";
import { jsonFetch } from "./api/client";
import { clearSession, readSavedUser, saveSession } from "./utils/storage";
import Icon from "./components/common/Icon";
import Badge from "./components/common/Badge";
import Login from "./features/auth/Login";
import AccountSettings from "./features/account/AccountSettings";
import Stats from "./features/dashboard/Stats";
import EmployeePage from "./pages/EmployeePage";
import ManagementPage from "./pages/ManagementPage";

// Keep the initial dashboard shape stable while data is loading or after logout.
const emptyData = {
  stats: {},
  files: [],
  requests: [],
  auditLogs: [],
  users: [],
};

export default function App() {
  // App-level state controls authentication, shared API data, and global messages.
  const [user, setUser] = useState(readSavedUser);
  const [data, setData] = useState(emptyData);
  const [login, setLogin] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);
  const [showAccount, setShowAccount] = useState(false);

  // Remove local credentials and return every shared view to its signed-out state.
  function signOut() {
    // Clear saved credentials and reset the application.
    clearSession();
    setUser(null);
    setData(emptyData);
    setError("");
    setNotice("");
    setShowAccount(false);
  }
  // Reload the dashboard snapshot used by both employee and management pages.
  async function refresh() {
    // Load the latest role-based dashboard snapshot.
    setLoading(true);
    try {
      setData(await jsonFetch("/bootstrap"));
      setError("");
    } catch (err) {
      if (err.status === 401) signOut();
      else setError(`Backend/database not connected: ${err.message}`);
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    // Refresh automatically after a user signs in.
    if (user) refresh();
  }, [user]);
  // Authenticate with the backend and persist the returned JWT/user profile.
  async function signIn(event) {
    // Submit the entered username and password.
    event.preventDefault();
    setError("");
    try {
      const result = await jsonFetch("/login", {
        method: "POST",
        body: JSON.stringify(login),
      });
      saveSession(result.token, result.user);
      setUser(result.user);
      setLogin({ username: "", password: "" });
    } catch (err) {
      setError(err.message);
    }
  }
  if (!user)
    // Keep protected pages hidden until login succeeds.
    return (
      <Login login={login} setLogin={setLogin} signIn={signIn} error={error} />
    );
  return (
    <main className="app-shell">
      {/* Page header with system branding and user controls. */}
      <header className="topbar">
        <div className="brand-area">
          <div className="brand-logo">
            <Icon name="building" size={25} />
          </div>
          <div>
            <p className="eyebrow">Registrar of Companies · Sri Lanka</p>
            <h1>
              {user.role === "management"
                ? "Record Room Management"
                : "Employee Workspace"}
            </h1>
            <p className="page-subtitle">
              Secure company file tracking and movement control
            </p>
          </div>
        </div>
        <div className="user-box">
          {/* Account, role, and logout controls. */}
          <button
            className="profile-trigger profile-trigger-simple"
            onClick={() => setShowAccount(true)}
            title="Open account settings"
          >
            <strong>{user.name}</strong>
            <span className="profile-chevron">▼</span>
          </button>
          <Badge text={user.role} />
          <button className="logout-button" onClick={signOut}>
            <Icon name="logout" size={18} />
            <span>Logout</span>
          </button>
        </div>
      </header>
      {loading && (
        /* Inform the user while records are loading. */
        <div className="alert info">Refreshing database records…</div>
      )}
      {error && <div className="alert error">{error}</div>}
      {notice && (
        /* Show a dismissible success message. */
        <div className="alert success notice-row">
          <span>{notice}</span>
          <button onClick={() => setNotice("")}>×</button>
        </div>
      )}
      {showAccount ? (
        /* Show account settings instead of the dashboard. */
        <AccountSettings
          user={user}
          onBack={() => setShowAccount(false)}
          onUpdated={(updated) => {
            saveSession(updated.token, updated.user);
            setUser(updated.user);
            setNotice("Account settings updated successfully.");
            setShowAccount(false);
          }}
          setError={setError}
        />
      ) : (
        <>
          {/* Shared statistics and the correct role workspace. */}
          <Stats stats={data.stats} role={user.role} />
          {user.role === "management" ? (
            <ManagementPage
              data={data}
              user={user}
              refresh={refresh}
              setError={setError}
              setNotice={setNotice}
            />
          ) : (
            <EmployeePage
              data={data}
              user={user}
              refresh={refresh}
              setError={setError}
              setNotice={setNotice}
            />
          )}
        </>
      )}
    </main>
  );
}
