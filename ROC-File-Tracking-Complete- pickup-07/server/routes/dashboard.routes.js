// Main responsibilities in this file:
// Handles role filters.
// Handles statistics.
// Handles file loading.
// Handles request loading.
// Handles management data.
// Handles bootstrap response.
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
// Return the role-filtered dashboard snapshot used after login and refresh.
router.get("/bootstrap", async (req, res) => {
  try {
    const isManagement = req.user.role === "management";
    const ownFilter = isManagement ? "" : " AND employee_id = $1";
    const ownParams = isManagement ? [] : [req.user.id];

    const stats = (
      await q(
        `
          SELECT
            (SELECT count(*) FROM old."Files")::int AS "totalFiles",
            (
              SELECT count(*)
              FROM old."Files" f
              WHERE lower(coalesce(nullif(f."Status", ''), 'available')) = 'available'
            )::int AS available,
            (SELECT count(*) FROM tracking.borrow_requests WHERE status = 'pending'${ownFilter})::int AS pending,
            (SELECT count(*) FROM tracking.borrow_requests WHERE status = 'approved'${ownFilter})::int AS approved,
            (SELECT count(*) FROM tracking.borrow_requests WHERE status = 'issued'${ownFilter})::int AS issued,
            (
              SELECT count(*)
              FROM tracking.borrow_requests
              WHERE status = 'issued'
                AND needed_until < current_date${ownFilter}
            )::int AS overdue
        `,
        ownParams,
      )
    ).rows[0];

    const files = (
      await q(
        `${fileSelect} WHERE f."File_No" IS NOT NULL ORDER BY f."File_No" LIMIT 200`,
      )
    ).rows.map(fileRow);

    const requests = isManagement
      ? await requestRows()
      : await requestRows("WHERE br.employee_id = $1", [req.user.id]);

    const auditLogs = isManagement
      ? (
          await q(`
            SELECT
              a.id,
              a.action,
              a.created_at,
              coalesce(p.display_name, a.user_id) AS "user"
            FROM tracking.audit_logs a
            LEFT JOIN tracking.user_profiles p ON p.user_id = a.user_id
            ORDER BY a.created_at DESC
            LIMIT 100
          `)
        ).rows
      : [];

    const users = isManagement
      ? (
          await q(`
            SELECT
              u."User_ID" AS id,
              coalesce(p.display_name, u."User_ID") AS name,
              u."User_ID" AS username,
              coalesce(
                p.role,
                CASE WHEN u."AccLevel" ILIKE '%Admin%' THEN 'management' ELSE 'employee' END
              ) AS role,
              coalesce(p.department, 'ROC') AS department,
              coalesce(p.email, '') AS email
            FROM old."Users" u
            LEFT JOIN tracking.user_profiles p ON p.user_id = u."User_ID"
            ORDER BY u."User_ID"
          `)
        ).rows
      : [];

    res.json({ stats, files, requests, auditLogs, users });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/files", async (req, res) => {
  try {
    const term = clean(req.query.q);
    const limit = safeLimit(req.query.limit, 100, 500);
    const params = [];
    let where = 'WHERE f."File_No" IS NOT NULL';

    if (term) {
      params.push(`%${term}%`);
      where += `
        AND (
          f."File_No" ILIKE $1
          OR f."Com_No" ILIKE $1
          OR c.company_name ILIKE $1
          OR f."RackShelf_No" ILIKE $1
        )
      `;
    }

    params.push(limit);
    const rows = (
      await q(
        `${fileSelect} ${where} ORDER BY f."File_No" NULLS LAST LIMIT $${params.length}`,
        params,
      )
    ).rows;

    res.json(rows.map(fileRow));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
