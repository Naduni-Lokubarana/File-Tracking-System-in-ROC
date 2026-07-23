// Main responsibilities in this file:
// Handles health checks.
// Handles database totals.
// Handles login validation.
// Handles password checks.
// Handles tokens.
// Handles safe user data.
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
// Unauthenticated health check confirms both API and legacy tables are reachable.
router.get("/health", async (_req, res) => {
  try {
    const counts = (
      await q(`
        SELECT
          (SELECT count(*) FROM old."Files") AS files,
          (SELECT count(*) FROM old."Company") AS companies,
          (SELECT count(*) FROM old."Loan") AS "fileRecords",
          (SELECT count(*) FROM old."Officer") AS officers
      `)
    ).rows[0];
    res.json({
      ok: true,
      database: process.env.PG_DATABASE || "filetrackingsystem",
      counts,
    });
  } catch (error) {
    res.status(500).json({ ok: false, message: error.message });
  }
});

// Verify credentials and return a signed token plus the normalized user profile.
router.post("/login", async (req, res) => {
  try {
    const username = clean(req.body.username);
    const password = String(req.body.password ?? "");
    if (!username || !password) {
      return res
        .status(400)
        .json({ message: "Username and password are required." });
    }

    const result = await q(
      `
        SELECT
          u."User_ID" AS id,
          u."Passwrd" AS password,
          u."AccLevel" AS access,
          p.display_name,
          p.department,
          p.email,
          p.role
        FROM old."Users" u
        LEFT JOIN tracking.user_profiles p ON p.user_id = u."User_ID"
        WHERE lower(u."User_ID") = lower($1)
        LIMIT 1
      `,
      [username],
    );

    if (
      !result.rowCount ||
      !(await verifyPassword(password, result.rows[0].password))
    ) {
      return res.status(401).json({ message: "Invalid username or password." });
    }

    const row = result.rows[0];
    const user = {
      id: row.id,
      name: row.display_name || row.id,
      username: row.id,
      role: row.role || normalizeRole(row.access),
      department: row.department || "ROC",
      email: row.email || "",
    };

    await audit(user.id, "Logged in");
    res.json({ token: signToken(user), user });
  } catch (error) {
    res
      .status(500)
      .json({ message: `Database login failed: ${error.message}` });
  }
});

export default router;
