// Main responsibilities in this file:
// Handles login fields.
// Handles username changes.
// Handles password changes.
// Handles form submission.
// Handles login errors.
// Handles demo accounts.
import Icon from "../../components/common/Icon";

// Controlled login form; authentication state remains in the root App component.
export default function Login({ login, setLogin, signIn, error }) {
  return (
    <main className="login-page">
      {/* Centered card containing the complete login page. */}
      <section className="login-card">
        {/* System identity and short feature description. */}
        <div className="logo-mark">FT</div>
        <p className="eyebrow">ROC Company Records</p>
        <h1>File Tracking System</h1>
        <p className="muted">
          Search the full company-file database, request files, record pickup
          details, approve, issue, return, and review the audit trail.
        </p>
        <form onSubmit={signIn} className="form-grid">
          {/* Controlled username field. */}
          <label>
            Username
            <input
              value={login.username}
              onChange={(event) =>
                setLogin({ ...login, username: event.target.value })
              }
              required
              autoComplete="username"
              placeholder="Enter username"
            />
          </label>
          <label>
            Password
            {/* Hidden controlled password field. */}
            <input
              type="password"
              value={login.password}
              onChange={(event) =>
                setLogin({ ...login, password: event.target.value })
              }
              required
              autoComplete="current-password"
              placeholder="Enter password"
            />
          </label>
          {error && <div className="alert error">{error}</div>}
          {/* Submit the credentials to the root application. */}
          <button className="primary">Login</button>
        </form>
        <div className="demo-box">
          {/* Initial accounts are shown for local demonstration only. */}
          <b>Initial database accounts</b>
          <span>Management: Kasun / 1234</span>
          <span>Employee: user / user</span>
          <small>
            Change or replace these accounts before production deployment.
          </small>
        </div>
      </section>
    </main>
  );
}
