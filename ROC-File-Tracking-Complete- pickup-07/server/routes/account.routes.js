// Main responsibilities in this file:
// Handles profile input.
// Handles password validation.
// Handles password checks.
// Handles database updates.
// Handles audit entries.
// Handles new tokens.
import { Router } from "express";
import bcrypt from "bcryptjs";
import {
  pool,
  q,
  clean,
  safeLimit,
  fileRow,
  requestRow,
  normalizeRole,
  verifyPassword,
  audit,
  signToken,
  fileSelect,
  requestRows,
  managementOnly,
} from "../core.js";

const router = Router();
// Update the current user's profile and password in one database transaction.
router.patch("/account", async (req, res) => {
  const client = await pool.connect();
  try {
    const name = clean(req.body.name);
    const department = clean(req.body.department) || "ROC";
    const email = clean(req.body.email);
    const currentPassword = String(req.body.currentPassword ?? "");
    const newPassword = String(req.body.newPassword ?? "");

    if (!name)
      return res.status(400).json({ message: "Full name is required." });
    if (newPassword && newPassword.length < 4) {
      return res
        .status(400)
        .json({ message: "New password must contain at least 4 characters." });
    }

    await client.query("BEGIN");
    const account = await client.query(
      `SELECT "Passwrd" AS password, "AccLevel" AS access FROM old."Users" WHERE "User_ID" = $1 FOR UPDATE`,
      [req.user.id],
    );
    if (!account.rowCount) {
      await client.query("ROLLBACK");
      return res.status(404).json({ message: "Account was not found." });
    }

    if (newPassword) {
      if (
        !currentPassword ||
        !(await verifyPassword(currentPassword, account.rows[0].password))
      ) {
        await client.query("ROLLBACK");
        return res
          .status(400)
          .json({ message: "Current password is incorrect." });
      }
      const passwordHash = await bcrypt.hash(newPassword, 10);
      await client.query(
        `UPDATE old."Users" SET "Passwrd" = $1 WHERE "User_ID" = $2`,
        [passwordHash, req.user.id],
      );
    }

    const profile = await client.query(
      `
        INSERT INTO tracking.user_profiles(user_id, display_name, department, email, role)
        VALUES($1, $2, $3, $4, $5)
        ON CONFLICT(user_id) DO UPDATE SET
          display_name = excluded.display_name,
          department = excluded.department,
          email = excluded.email,
          updated_at = now()
        RETURNING display_name, department, email, role
      `,
      [req.user.id, name, department, email, req.user.role],
    );
    await audit(
      req.user.id,
      newPassword
        ? "Updated account profile and password"
        : "Updated account profile",
      client,
    );
    await client.query("COMMIT");

    const row = profile.rows[0];
    const user = {
      id: req.user.id,
      username: req.user.id,
      name: row.display_name || req.user.id,
      department: row.department || "ROC",
      email: row.email || "",
      role: row.role || normalizeRole(account.rows[0].access),
    };
    res.json({ user, token: signToken(user) });
  } catch (error) {
    await client.query("ROLLBACK").catch(() => {});
    res.status(500).json({ message: error.message });
  } finally {
    client.release();
  }
});

export default router;
