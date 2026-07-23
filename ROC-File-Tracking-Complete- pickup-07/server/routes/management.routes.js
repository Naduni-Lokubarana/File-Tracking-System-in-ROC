// Main responsibilities in this file:
// Handles new accounts.
// Handles user profiles.
// Handles password updates.
// Handles new files.
// Handles duplicate checks.
// Handles audit entries.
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
// Management endpoint for creating application accounts and user profiles.
router.post("/users", managementOnly, async (req, res) => {
  const client = await pool.connect();
  try {
    const name = clean(req.body.name);
    const username = clean(req.body.username);
    const password = String(req.body.password ?? "");
    const role = req.body.role === "management" ? "management" : "employee";
    const department = clean(req.body.department) || "ROC";
    const email = clean(req.body.email);

    if (!name || !username || password.length < 4) {
      return res
        .status(400)
        .json({
          message:
            "Name, username, and a password of at least 4 characters are required.",
        });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    await client.query("BEGIN");
    await client.query(
      `INSERT INTO old."Users"("User_ID", "Passwrd", "AccLevel") VALUES($1, $2, $3)`,
      [username, passwordHash, role === "management" ? "Admin" : "Operator"],
    );
    await client.query(
      `
        INSERT INTO tracking.user_profiles(user_id, display_name, department, email, role)
        VALUES($1, $2, $3, $4, $5)
        ON CONFLICT(user_id) DO UPDATE SET
          display_name = excluded.display_name,
          department = excluded.department,
          email = excluded.email,
          role = excluded.role,
          updated_at = now()
      `,
      [username, name, department, email, role],
    );
    await audit(req.user.id, `Created user ${username}`, client);
    await client.query("COMMIT");
    res.status(201).json({ id: username });
  } catch (error) {
    await client.query("ROLLBACK").catch(() => {});
    res
      .status(400)
      .json({
        message:
          error.code === "23505"
            ? "That username already exists."
            : error.message,
      });
  } finally {
    client.release();
  }
});

router.post("/files", managementOnly, async (req, res) => {
  const client = await pool.connect();
  try {
    const fileNo = clean(req.body.fileNo);
    const companyNo = clean(req.body.companyNo);
    const companyName = clean(req.body.companyName);
    const category = clean(req.body.category);
    const location = clean(req.body.location);

    if (!fileNo || !companyNo || !companyName || !category || !location) {
      return res
        .status(400)
        .json({
          message:
            "File number, company number, company name, category, and location are required.",
        });
    }

    await client.query("BEGIN");
    const duplicate = await client.query(
      `SELECT 1 FROM old."Files" WHERE "File_No" = $1 LIMIT 1`,
      [fileNo],
    );
    if (duplicate.rowCount)
      throw Object.assign(new Error("That file number already exists."), {
        code: "DUPLICATE_FILE",
      });

    await client.query(
      `
        INSERT INTO old."Company"("Com_No", "Com_Name", "Com_Cat")
        VALUES($1, $2, $3)
        ON CONFLICT ("Com_No") WHERE "Com_No" IS NOT NULL
        DO UPDATE SET
          "Com_Name" = excluded."Com_Name",
          "Com_Cat" = excluded."Com_Cat"
      `,
      [companyNo, companyName, category],
    );
    await client.query(
      `
        INSERT INTO old."Files"("File_No", "Com_No", "RackShelf_No", "Status", "Com_Cat")
        VALUES($1, $2, $3, 'Available', $4)
      `,
      [fileNo, companyNo, location, category],
    );
    await audit(req.user.id, `Added file ${fileNo}`, client);
    await client.query("COMMIT");
    res.status(201).json({ id: fileNo });
  } catch (error) {
    await client.query("ROLLBACK").catch(() => {});
    res.status(400).json({ message: error.message });
  } finally {
    client.release();
  }
});

export default router;
