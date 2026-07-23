// Main responsibilities in this file:
// Handles environment settings.
// Handles database pool.
// Handles validation helpers.
// Handles row mapping.
// Handles passwords.
// Handles schema setup.
import crypto from "node:crypto";
import express from "express";
import pg from "pg";
import cors from "cors";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

// Load local server/database settings before creating shared infrastructure.
dotenv.config({ path: "./server/.env" });

const { Pool } = pg;
export const PORT = Number(process.env.PORT || 5000);
export const JWT_SECRET =
  process.env.JWT_SECRET || "roc-local-development-change-me";
export const CORS_ORIGIN = process.env.CORS_ORIGIN || "http://localhost:5173";

// A single PostgreSQL pool is reused by every API route.
export const pool = new Pool({
  host: process.env.PG_HOST || "localhost",
  port: Number(process.env.PG_PORT || 5432),
  database: process.env.PG_DATABASE || "filetrackingsystem",
  user: process.env.PG_USER || "postgres",
  password: process.env.PG_PASSWORD || "",
  max: Number(process.env.PG_POOL_MAX || 10),
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 10_000,
});

export const q = (text, params = []) => pool.query(text, params);
// Convert database roles into the two roles used by the interface.
export const normalizeRole = (value) =>
  /admin|management/i.test(value || "") ? "management" : "employee";
export const clean = (value) => String(value ?? "").trim();
// Keep query result limits inside a safe range.
export const safeLimit = (value, fallback = 100, maximum = 500) => {
  const parsed = Number(value);
  return Number.isFinite(parsed)
    ? Math.max(1, Math.min(parsed, maximum))
    : fallback;
};

export const fileRow = (row) => ({
  // Convert legacy file columns into frontend-friendly names.
  id: row.file_no,
  fileNo: row.file_no,
  companyNo: row.com_no || "",
  name: row.company_name || row.com_no || "Company file",
  category: row.com_cat || "",
  location: row.location || "Not recorded",
  status: row.status || "available",
  description: row.com_no ? `Company No: ${row.com_no}` : "",
  borrowedBy: row.borrowed_by || "",
  borrowedSince: row.borrowed_since || null,
  expectedReturn: row.expected_return || null,
  availabilitySource: row.availability_source || "",
});

export const requestRow = (row) => ({
  // Combine request, employee, file, and pickup details.
  id: row.id,
  fileId: row.file_no,
  employeeId: row.employee_id,
  fileNo: row.file_no,
  fileName: row.file_name || row.company_name || row.com_no || "Company file",
  fileLocation: row.location || "",
  employeeName: row.employee_name || row.employee_id,
  department: row.department || "",
  priority: row.priority,
  purpose: row.purpose,
  neededUntil: row.needed_until,
  status: row.status,
  requestedAt: row.requested_at,
  approvedAt: row.approved_at,
  issuedAt: row.issued_at,
  returnedAt: row.returned_at,
  rejectedReason: row.rejected_reason,
  returnNote: row.return_note,
  pickupPerson: row.pickup_person_name
    ? {
        personName: row.pickup_person_name,
        nic: row.pickup_person_nic,
        phone: row.pickup_person_phone,
        department: row.pickup_person_department,
        note: row.pickup_note,
      }
    : null,
});

export const fileRecordRow = (row) => ({
  // Convert a movement row into a file-history record.
  id: row.record_id,
  fileNo: row.file_no || "",
  officerId: row.officer_id || "",
  officerName: row.officer_name || row.officer_id || "",
  companyNo: row.com_no || "",
  companyName: row.company_name || "",
  location: row.location || "",
  issuedAt: row.date_issued,
  returnedAt: row.date_returned,
  category: row.category || "",
  userId: row.user_id || "",
  status: row.date_returned ? "returned" : "active",
});

export function signToken(user) {
  // Store only the details required by protected routes.
  return jwt.sign(
    {
      sub: user.id,
      role: user.role,
      name: user.name,
      department: user.department,
    },
    JWT_SECRET,
    { expiresIn: "12h" },
  );
}

export function auth(req, res, next) {
  // Read and verify the bearer token sent by the frontend.
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  if (!token) return res.status(401).json({ message: "Please log in again." });

  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = {
      id: String(payload.sub),
      role: payload.role,
      name: payload.name,
      department: payload.department,
    };
    next();
  } catch {
    res
      .status(401)
      .json({
        message: "Your login session has expired. Please log in again.",
      });
  }
}

export function managementOnly(req, res, next) {
  // Stop employees from opening management-only endpoints.
  if (req.user?.role !== "management") {
    return res.status(403).json({ message: "Management access is required." });
  }
  next();
}

function constantTimeEqual(left, right) {
  // Compare legacy passwords without timing leaks.
  const a = Buffer.from(String(left));
  const b = Buffer.from(String(right));
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export async function verifyPassword(plainPassword, storedPassword) {
  // Support both hashed and older stored passwords.
  if (/^\$2[aby]\$/.test(storedPassword || "")) {
    return bcrypt.compare(plainPassword, storedPassword);
  }
  return constantTimeEqual(plainPassword, storedPassword || "");
}

export async function audit(userId, action, client = null) {
  // Save a description of an important system action.
  const runner = client || pool;
  await runner.query(
    "INSERT INTO tracking.audit_logs(user_id, action) VALUES($1, $2)",
    [userId || null, action],
  );
}

export const fileSelect = `
  SELECT
    f."File_No" AS file_no,
    f."Com_No" AS com_no,
    f."Com_Cat" AS com_cat,
    f."RackShelf_No" AS location,
    CASE
      WHEN nr.status = 'approved' THEN 'reserved'
      WHEN nr.status = 'issued' THEN 'borrowed'
      WHEN ll.active_record_id IS NOT NULL THEN 'borrowed'
      ELSE lower(coalesce(nullif(f."Status", ''), 'available'))
    END AS status,
    c.company_name,
    coalesce(nr.employee_name, ll.officer_name) AS borrowed_by,
    coalesce(nr.issued_at, ll.date_issued) AS borrowed_since,
    nr.needed_until AS expected_return,
    CASE
      WHEN nr.status IS NOT NULL THEN 'new request'
      WHEN ll.active_record_id IS NOT NULL THEN 'legacy file record'
      ELSE ''
    END AS availability_source
  FROM old."Files" f
  LEFT JOIN LATERAL (
    SELECT c."Com_Name" AS company_name
    FROM old."Company" c
    WHERE c."Com_No" = f."Com_No"
    LIMIT 1
  ) c ON true
  LEFT JOIN LATERAL (
    SELECT
      br.status,
      br.needed_until,
      br.issued_at,
      coalesce(up.display_name, br.employee_id) AS employee_name
    FROM tracking.borrow_requests br
    LEFT JOIN tracking.user_profiles up ON up.user_id = br.employee_id
    WHERE br.file_no = f."File_No"
      AND br.status IN ('approved', 'issued')
    ORDER BY br.updated_at DESC
    LIMIT 1
  ) nr ON true
  LEFT JOIN LATERAL (
    SELECT
      l."Loan_ID" AS active_record_id,
      l."Date_Issued" AS date_issued,
      coalesce(o."Name", l."Officer_ID") AS officer_name
    FROM old."Loan" l
    LEFT JOIN old."Officer" o ON o."Officer_ID" = l."Officer_ID"
    WHERE l."File_No" = f."File_No"
      AND l."Date_Returned" IS NULL
    ORDER BY l."Date_Issued" DESC NULLS LAST, l."Loan_ID" DESC
    LIMIT 1
  ) ll ON nr.status IS NULL
`;

export async function requestRows(where = "", params = []) {
  // Load requests with their related user and file information.
  const sql = `
    SELECT
      br.*,
      coalesce(up.display_name, br.employee_id) AS employee_name,
      coalesce(up.department, '') AS department,
      c.company_name,
      f."Com_No" AS com_no,
      f."RackShelf_No" AS location
    FROM tracking.borrow_requests br
    LEFT JOIN tracking.user_profiles up ON up.user_id = br.employee_id
    LEFT JOIN old."Files" f ON f."File_No" = br.file_no
    LEFT JOIN LATERAL (
      SELECT c."Com_Name" AS company_name
      FROM old."Company" c
      WHERE c."Com_No" = f."Com_No"
      LIMIT 1
    ) c ON true
    ${where}
    ORDER BY br.requested_at DESC
    LIMIT 500
  `;
  return (await q(sql, params)).rows.map(requestRow);
}

export async function ensureSchema() {
  // Create workflow tables and initial accounts when missing.
  await q(`
    CREATE SCHEMA IF NOT EXISTS tracking;

    CREATE TABLE IF NOT EXISTS tracking.user_profiles (
      user_id text PRIMARY KEY,
      display_name text,
      department text,
      email text,
      role text NOT NULL DEFAULT 'employee',
      created_at timestamptz NOT NULL DEFAULT now(),
      updated_at timestamptz NOT NULL DEFAULT now()
    );

    CREATE TABLE IF NOT EXISTS tracking.borrow_requests (
      id bigserial PRIMARY KEY,
      file_no text NOT NULL,
      employee_id text NOT NULL,
      priority text NOT NULL DEFAULT 'Normal',
      purpose text NOT NULL,
      needed_until date,
      status text NOT NULL DEFAULT 'pending',
      pickup_person_name text,
      pickup_person_nic text,
      pickup_person_phone text,
      pickup_person_department text,
      pickup_note text,
      approved_by text,
      issued_by text,
      returned_by text,
      rejected_reason text,
      return_note text,
      requested_at timestamptz NOT NULL DEFAULT now(),
      approved_at timestamptz,
      issued_at timestamptz,
      returned_at timestamptz,
      updated_at timestamptz NOT NULL DEFAULT now()
    );

    CREATE TABLE IF NOT EXISTS tracking.audit_logs (
      id bigserial PRIMARY KEY,
      user_id text,
      action text NOT NULL,
      created_at timestamptz NOT NULL DEFAULT now()
    );

    CREATE SEQUENCE IF NOT EXISTS tracking.legacy_loan_id_seq START 1;
    CREATE INDEX IF NOT EXISTS br_file_status_idx ON tracking.borrow_requests(file_no, status);
    CREATE INDEX IF NOT EXISTS br_employee_idx ON tracking.borrow_requests(employee_id, requested_at DESC);
    CREATE INDEX IF NOT EXISTS audit_created_idx ON tracking.audit_logs(created_at DESC);
  `);

  const fileRecordTable = await q(`SELECT to_regclass('old."Loan"') AS name`);
  if (fileRecordTable.rows[0]?.name) {
    await q(`
      CREATE UNIQUE INDEX IF NOT EXISTS files_file_no_uidx
        ON old."Files"("File_No") WHERE "File_No" IS NOT NULL;
      CREATE UNIQUE INDEX IF NOT EXISTS company_com_no_uidx
        ON old."Company"("Com_No") WHERE "Com_No" IS NOT NULL;
      CREATE UNIQUE INDEX IF NOT EXISTS officer_id_uidx
        ON old."Officer"("Officer_ID") WHERE "Officer_ID" IS NOT NULL;
      CREATE UNIQUE INDEX IF NOT EXISTS loan_id_uidx
        ON old."Loan"("Loan_ID") WHERE "Loan_ID" IS NOT NULL;
      CREATE INDEX IF NOT EXISTS loan_active_file_idx
        ON old."Loan"("File_No", "Loan_ID" DESC) WHERE "Date_Returned" IS NULL;
    `);
    await q(`
      SELECT setval(
        'tracking.legacy_loan_id_seq',
        GREATEST(
          coalesce((SELECT max("Loan_ID") FROM old."Loan"), 0) + 1,
          (SELECT last_value FROM tracking.legacy_loan_id_seq) + 1
        )::bigint,
        false
      )
    `);
  }
}
