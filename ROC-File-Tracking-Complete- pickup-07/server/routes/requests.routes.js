// Main responsibilities in this file:
// Handles new requests.
// Handles active checks.
// Handles cancellation.
// Handles pickup details.
// Handles management actions.
// Handles movement records.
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
// Employees create requests only for existing files without an active request.
router.post("/requests", async (req, res) => {
  try {
    // Read and clean the submitted request fields.
    const fileId = clean(req.body.fileId);
    const priority = ["Low", "Normal", "Urgent"].includes(req.body.priority)
      ? req.body.priority
      : "Normal";
    const purpose = clean(req.body.purpose);
    const neededUntil = clean(req.body.neededUntil) || null;

    if (!fileId || !purpose) {
      // Reject incomplete file requests.
      return res
        .status(400)
        .json({ message: "File and purpose are required." });
    }

    const file = (
      // Confirm that the selected file exists.
      await q(
        `SELECT "File_No", "Status" FROM old."Files" WHERE "File_No" = $1 LIMIT 1`,
        [fileId],
      )
    ).rows[0];
    if (!file) return res.status(404).json({ message: "File not found." });

    const activeRequest = (
      // Check new workflow records for an active request.
      await q(
        `
          SELECT coalesce(p.display_name, br.employee_id) AS employee_name
          FROM tracking.borrow_requests br
          LEFT JOIN tracking.user_profiles p ON p.user_id = br.employee_id
          WHERE br.file_no = $1
            AND br.status IN ('approved', 'issued')
          LIMIT 1
        `,
        [fileId],
      )
    ).rows[0];

    const activeLegacyRecord = (
      // Check legacy records for an unreturned file.
      await q(
        `
          SELECT coalesce(o."Name", l."Officer_ID") AS employee_name
          FROM old."Loan" l
          LEFT JOIN old."Officer" o ON o."Officer_ID" = l."Officer_ID"
          WHERE l."File_No" = $1
            AND l."Date_Returned" IS NULL
          ORDER BY l."Date_Issued" DESC NULLS LAST
          LIMIT 1
        `,
        [fileId],
      )
    ).rows[0];

    if (
      activeRequest ||
      activeLegacyRecord ||
      !/available/i.test(file.Status || "")
    ) {
      return res.status(409).json({
        message: `${fileId} is already borrowed or reserved by ${activeRequest?.employee_name || activeLegacyRecord?.employee_name || "another employee"}.`,
      });
    }

    await q(
      // Insert the valid request with pending status.
      `
        INSERT INTO tracking.borrow_requests(file_no, employee_id, priority, purpose, needed_until)
        VALUES($1, $2, $3, $4, $5)
      `,
      [fileId, req.user.id, priority, purpose, neededUntil],
    );
    await audit(req.user.id, `Requested file ${fileId}`);
    res.status(201).json({ ok: true });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.patch("/requests/:id", async (req, res) => {
  // Process one workflow action inside a transaction.
  const client = await pool.connect();
  try {
    const id = req.params.id;
    const action = clean(req.body.action);
    const reason = clean(req.body.reason);
    const returnNote = clean(req.body.returnNote);
    const pickupPerson = req.body.pickupPerson || {};

    await client.query("BEGIN");
    // Lock the request while its status is changing.
    const request = (
      await client.query(
        "SELECT * FROM tracking.borrow_requests WHERE id = $1 FOR UPDATE",
        [id],
      )
    ).rows[0];

    if (!request) {
      await client.query("ROLLBACK");
      return res.status(404).json({ message: "Request not found." });
    }

    const ownsRequest = request.employee_id === req.user.id;
    const isManagement = req.user.role === "management";

    if (action === "pickup") {
      // Save collector details for an approved request.
      if (!ownsRequest)
        throw new Error("You can only update your own request.");
      if (request.status !== "approved")
        throw new Error(
          "Pickup details can only be added to an approved request.",
        );
      if (
        !clean(pickupPerson.personName) ||
        !clean(pickupPerson.nic) ||
        !clean(pickupPerson.phone)
      ) {
        throw new Error("Pickup person name, NIC/ID, and phone are required.");
      }
      await client.query(
        `
          UPDATE tracking.borrow_requests SET
            pickup_person_name = $1,
            pickup_person_nic = $2,
            pickup_person_phone = $3,
            pickup_person_department = $4,
            pickup_note = $5,
            updated_at = now()
          WHERE id = $6
        `,
        [
          clean(pickupPerson.personName),
          clean(pickupPerson.nic),
          clean(pickupPerson.phone),
          clean(pickupPerson.department),
          clean(pickupPerson.note),
          id,
        ],
      );
    } else if (action === "cancel") {
      // Allow an employee to cancel a pending request.
      if (!ownsRequest)
        throw new Error("You can only cancel your own request.");
      if (request.status !== "pending")
        throw new Error("Only pending requests can be cancelled.");
      await client.query(
        `UPDATE tracking.borrow_requests SET status = 'cancelled', updated_at = now() WHERE id = $1`,
        [id],
      );
    } else {
      if (!isManagement)
        throw new Error("Management access is required for this action.");

      if (action === "approve") {
        // Reserve the file after management approval.
        if (request.status !== "pending")
          throw new Error("Only pending requests can be approved.");
        const conflict = await client.query(
          `
            SELECT 1
            FROM tracking.borrow_requests
            WHERE file_no = $1
              AND status IN ('approved', 'issued')
              AND id <> $2
            LIMIT 1
          `,
          [request.file_no, id],
        );
        const legacyConflict = await client.query(
          `SELECT 1 FROM old."Loan" WHERE "File_No" = $1 AND "Date_Returned" IS NULL LIMIT 1`,
          [request.file_no],
        );
        if (conflict.rowCount || legacyConflict.rowCount) {
          throw new Error(
            "This file already has an active request or legacy file record.",
          );
        }
        await client.query(
          `
            UPDATE tracking.borrow_requests SET
              status = 'approved',
              approved_by = $1,
              approved_at = now(),
              updated_at = now()
            WHERE id = $2
          `,
          [req.user.id, id],
        );
        await client.query(
          `UPDATE old."Files" SET "Status" = 'Reserved' WHERE "File_No" = $1`,
          [request.file_no],
        );
      } else if (action === "reject") {
        // Close the pending request with a rejection reason.
        if (request.status !== "pending")
          throw new Error("Only pending requests can be rejected.");
        await client.query(
          `
            UPDATE tracking.borrow_requests SET
              status = 'rejected',
              rejected_reason = $1,
              updated_at = now()
            WHERE id = $2
          `,
          [reason, id],
        );
      } else if (action === "issue") {
        // Issue the approved file to the recorded collector.
        if (request.status !== "approved")
          throw new Error("Only approved requests can be issued.");
        if (
          !request.pickup_person_name ||
          !request.pickup_person_nic ||
          !request.pickup_person_phone
        ) {
          throw new Error(
            "Pickup person details must be saved before issuing the file.",
          );
        }

        const fileRecordId = (
          await client.query(
            `SELECT nextval('tracking.legacy_loan_id_seq') AS id`,
          )
        ).rows[0].id;
        await client.query(
          `
            UPDATE tracking.borrow_requests SET
              status = 'issued',
              issued_by = $1,
              issued_at = now(),
              updated_at = now()
            WHERE id = $2
          `,
          [req.user.id, id],
        );
        await client.query(
          `
            INSERT INTO old."Loan"(
              "Loan_ID", "File_No", "Officer_ID", "Date_Issued", "Category", "User_ID"
            ) VALUES($1, $2, $3, now(), 'Request', $4)
          `,
          [fileRecordId, request.file_no, request.employee_id, req.user.id],
        );
        await client.query(
          `
            UPDATE old."Files" SET
              "Status" = 'Borrowed',
              "L_Officer" = $2,
              "L_Date" = now()::text
            WHERE "File_No" = $1
          `,
          [request.file_no, request.employee_id],
        );
      } else if (action === "return") {
        // Close the movement and release the file.
        if (request.status !== "issued")
          throw new Error("Only issued requests can be returned.");
        await client.query(
          `
            UPDATE tracking.borrow_requests SET
              status = 'returned',
              returned_by = $1,
              returned_at = now(),
              return_note = $2,
              updated_at = now()
            WHERE id = $3
          `,
          [req.user.id, returnNote, id],
        );
        await client.query(
          `
            UPDATE old."Loan" SET "Date_Returned" = now()
            WHERE "Loan_ID" = (
              SELECT "Loan_ID"
              FROM old."Loan"
              WHERE "File_No" = $1
                AND "Date_Returned" IS NULL
              ORDER BY "Loan_ID" DESC
              LIMIT 1
            )
          `,
          [request.file_no],
        );
        await client.query(
          `
            UPDATE old."Files" SET
              "Status" = 'Available',
              "L_Officer" = NULL,
              "L_Date" = NULL
            WHERE "File_No" = $1
          `,
          [request.file_no],
        );
      } else {
        throw new Error("Unsupported request action.");
      }
    }

    await audit(req.user.id, `${action} request #${id}`, client);
    await client.query("COMMIT");
    // Return success only after every change is saved.
    res.json({ ok: true });
  } catch (error) {
    // Undo partial database changes when processing fails.
    await client.query("ROLLBACK").catch(() => {});
    res.status(409).json({ message: error.message });
  } finally {
    client.release();
  }
});

export default router;
