// Main responsibilities in this file:
// Handles search filters.
// Handles query conditions.
// Handles movement history.
// Handles pickup totals.
// Handles grouped records.
// Handles management access.
import { Router } from "express";
import bcrypt from "bcryptjs";
import {
  pool,
  q,
  clean,
  safeLimit,
  fileRow,
  requestRow,
  fileRecordRow,
  normalizeRole,
  verifyPassword,
  audit,
  signToken,
  fileSelect,
  requestRows,
  managementOnly,
} from "../core.js";

const router = Router();
// Management-only movement history with search, active-only, and limit filters.
async function getFileRecords(req, res) {
  try {
    const term = clean(req.query.q);
    const active = String(req.query.active || "") === "true";
    const limit = safeLimit(req.query.limit, 100, 300);
    const params = [];
    const conditions = [];

    if (active) conditions.push('l."Date_Returned" IS NULL');
    if (term) {
      params.push(`%${term}%`);
      conditions.push(`
        (
          l."File_No" ILIKE $${params.length}
          OR l."Officer_ID" ILIKE $${params.length}
          OR o."Name" ILIKE $${params.length}
          OR f."Com_No" ILIKE $${params.length}
          OR c.company_name ILIKE $${params.length}
        )
      `);
    }

    params.push(limit);
    const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
    const rows = (
      await q(
        `
          SELECT
            l."Loan_ID" AS record_id,
            l."File_No" AS file_no,
            l."Officer_ID" AS officer_id,
            o."Name" AS officer_name,
            l."Date_Issued" AS date_issued,
            l."Date_Returned" AS date_returned,
            l."Category" AS category,
            l."User_ID" AS user_id,
            f."Com_No" AS com_no,
            f."RackShelf_No" AS location,
            c.company_name
          FROM old."Loan" l
          LEFT JOIN old."Officer" o ON o."Officer_ID" = l."Officer_ID"
          LEFT JOIN old."Files" f ON f."File_No" = l."File_No"
          LEFT JOIN LATERAL (
            SELECT company."Com_Name" AS company_name
            FROM old."Company" company
            WHERE company."Com_No" = f."Com_No"
            LIMIT 1
          ) c ON true
          ${where}
          ORDER BY l."Loan_ID" DESC
          LIMIT $${params.length}
        `,
        params,
      )
    ).rows;

    res.json(rows.map(fileRecordRow));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

// Primary endpoint uses the business name shown in the Management page.
router.get("/file-records", managementOnly, getFileRecords);


router.get("/pickup-person-report", managementOnly, async (req, res) => {
  try {
    const term = clean(req.query.q);
    const activeOnly = String(req.query.active || "") === "true";
    const params = [];
    const conditions = [
      "br.pickup_person_name IS NOT NULL",
      "br.status IN ('issued', 'returned')",
    ];

    if (activeOnly) conditions.push("br.status = 'issued'");
    if (term) {
      params.push(`%${term}%`);
      conditions.push(`
        (
          br.pickup_person_name ILIKE $${params.length}
          OR br.pickup_person_nic ILIKE $${params.length}
          OR br.pickup_person_phone ILIKE $${params.length}
          OR br.pickup_person_department ILIKE $${params.length}
          OR br.file_no ILIKE $${params.length}
        )
      `);
    }

    const rows = (
      await q(
        `
          SELECT
            lower(coalesce(nullif(br.pickup_person_nic, ''), br.pickup_person_name)) AS person_key,
            max(br.pickup_person_name) AS person_name,
            max(br.pickup_person_nic) AS nic,
            max(br.pickup_person_phone) AS phone,
            max(br.pickup_person_department) AS department,
            count(*)::int AS total_picked,
            count(*) FILTER (WHERE br.status = 'returned')::int AS returned_count,
            count(*) FILTER (WHERE br.status = 'issued')::int AS remaining_count,
            max(br.issued_at) AS last_pickup_at,
            json_agg(
              json_build_object(
                'requestId', br.id,
                'fileNo', br.file_no,
                'fileName', coalesce(c.company_name, f."Com_No", 'Company file'),
                'employeeName', coalesce(up.display_name, br.employee_id),
                'issuedAt', br.issued_at,
                'returnedAt', br.returned_at,
                'status', br.status,
                'returnNote', br.return_note
              ) ORDER BY br.issued_at DESC
            ) AS files
          FROM tracking.borrow_requests br
          LEFT JOIN tracking.user_profiles up ON up.user_id = br.employee_id
          LEFT JOIN old."Files" f ON f."File_No" = br.file_no
          LEFT JOIN LATERAL (
            SELECT company."Com_Name" AS company_name
            FROM old."Company" company
            WHERE company."Com_No" = f."Com_No"
            LIMIT 1
          ) c ON true
          WHERE ${conditions.join(" AND ")}
          GROUP BY lower(coalesce(nullif(br.pickup_person_nic, ''), br.pickup_person_name))
          ORDER BY remaining_count DESC, total_picked DESC, person_name
        `,
        params,
      )
    ).rows;

    res.json(
      rows.map((row) => ({
        id: row.person_key,
        personName: row.person_name || "",
        nic: row.nic || "",
        phone: row.phone || "",
        department: row.department || "",
        totalPicked: row.total_picked,
        returned: row.returned_count,
        remaining: row.remaining_count,
        lastPickupAt: row.last_pickup_at,
        files: row.files || [],
      })),
    );
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
