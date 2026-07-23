// Main responsibilities in this file:
// Handles profile fields.
// Handles password fields.
// Handles validation.
// Handles API updates.
// Handles saving state.
// Handles errors.
import { useState } from "react";
import { jsonFetch } from "../../api/client";
import Icon from "../../components/common/Icon";
import Badge from "../../components/common/Badge";

// Allows the signed-in user to update profile fields and optionally the password.
export default function AccountSettings({ user, onBack, onUpdated, setError }) {
  const [form, setForm] = useState({
    // Start with the signed-in user's current profile values.
    name: user.name || "",
    department: user.department || "",
    email: user.email || "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [saving, setSaving] = useState(false);
  const [localError, setLocalError] = useState("");

  // Validate password confirmation before sending the profile update.
  async function save(event) {
    // Validate and submit the account form.
    event.preventDefault();
    setLocalError("");
    setError("");
    if (form.newPassword && form.newPassword !== form.confirmPassword) {
      setLocalError("New password and confirmation do not match.");
      return;
    }
    if (form.newPassword && form.newPassword.length < 4) {
      setLocalError("New password must contain at least 4 characters.");
      return;
    }
    setSaving(true);
    try {
      // Send profile and password changes to the backend.
      const result = await jsonFetch("/account", {
        method: "PATCH",
        body: JSON.stringify({
          name: form.name,
          department: form.department,
          email: form.email,
          currentPassword: form.currentPassword,
          newPassword: form.newPassword,
        }),
      });
      onUpdated(result);
    } catch (err) {
      // Show a clear message when saving fails.
      setLocalError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    // Display the profile summary and editable account form.
    <section className="account-page">
      {/* Heading and button for returning to the dashboard. */}
      <div className="account-heading">
        <button className="back-button" onClick={onBack}>
          ← Back to dashboard
        </button>
        <div>
          <p className="eyebrow">Personal profile</p>
          <h2>Account settings</h2>
          <p className="muted">
            Manage your profile details and securely change your password.
          </p>
        </div>
      </div>
      <div className="account-grid">
        {/* Read-only summary of the signed-in account. */}
        <aside className="panel account-summary">
          <div className="account-avatar">
            {String(user.name || "U")
              .trim()
              .charAt(0)
              .toUpperCase()}
          </div>
          <h2>{user.name}</h2>
          <Badge text={user.role} />
          <div className="account-details">
            <span>
              <Icon name="user" size={18} /> Username
            </span>
            <strong>{user.username}</strong>
            <span>
              <Icon name="building" size={18} /> Department
            </span>
            <strong>{user.department}</strong>
          </div>
        </aside>
        <section className="panel">
          {/* Editable profile and password form. */}
          <form className="form-grid two" onSubmit={save}>
            <div className="section-title full">
              {/* Profile information section heading. */}
              <Icon name="user" />
              <div>
                <h3>Profile information</h3>
                <p>Keep your account details accurate and up to date.</p>
              </div>
            </div>
            <label>
              Full name
              {/* Update the user's display name. */}
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </label>
            <label>
              Username
              {/* Usernames cannot be changed on this page. */}
              <input value={user.username} disabled />
            </label>
            <label>
              Department
              <input
                value={form.department}
                onChange={(e) =>
                  setForm({ ...form, department: e.target.value })
                }
                required
              />
            </label>
            <label>
              Email address
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="name@domain.com"
              />
            </label>
            <div className="section-title full password-title">
              {/* Optional password-change section. */}
              <Icon name="settings" />
              <div>
                <h3>Change password</h3>
                <p>Leave these fields empty to keep your current password.</p>
              </div>
            </div>
            <label className="full">
              Current password
              <input
                type="password"
                value={form.currentPassword}
                onChange={(e) =>
                  setForm({ ...form, currentPassword: e.target.value })
                }
                autoComplete="current-password"
              />
            </label>
            <label>
              New password
              <input
                type="password"
                minLength="4"
                value={form.newPassword}
                onChange={(e) =>
                  setForm({ ...form, newPassword: e.target.value })
                }
                autoComplete="new-password"
              />
            </label>
            <label>
              Confirm new password
              <input
                type="password"
                minLength="4"
                value={form.confirmPassword}
                onChange={(e) =>
                  setForm({ ...form, confirmPassword: e.target.value })
                }
                autoComplete="new-password"
              />
            </label>
            {localError && <div className="alert error full">{localError}</div>}
            {/* Cancel or save the complete form. */}
            <div className="account-actions full">
              <button
                type="button"
                className="secondary-button"
                onClick={onBack}
              >
                Cancel
              </button>
              <button className="primary" disabled={saving}>
                {saving ? "Saving…" : "Save account settings"}
              </button>
            </div>
          </form>
        </section>
      </div>
    </section>
  );
}
