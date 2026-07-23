\set ON_ERROR_STOP on

TRUNCATE old."Company", old."Files", old."Loan", old."myTable", old."Officer";

INSERT INTO old."Company"
SELECT
  NULLIF(NULLIF(trim(replace("Com_No", chr(65279), '')), ''), 'NULL'),
  NULLIF(NULLIF(trim("Com_Name"), ''), 'NULL'),
  NULLIF(NULLIF(trim("Reg_Date"), ''), 'NULL'),
  NULLIF(NULLIF(trim("Com_Cat"), ''), 'NULL'),
  NULLIF(NULLIF(trim("NumPart"), ''), 'NULL'),
  NULLIF(NULLIF(trim("Remark"), ''), 'NULL'),
  NULLIF(NULLIF(trim("OldName"), ''), 'NULL'),
  NULLIF(NULLIF(trim("Rereg"), ''), 'NULL')
FROM old.company_import;

INSERT INTO old."Files"
SELECT
  NULLIF(NULLIF(trim(replace("File_No", chr(65279), '')), ''), 'NULL'),
  NULLIF(NULLIF(trim("Com_No"), ''), 'NULL'),
  NULLIF(NULLIF(trim("Date_Issued"), ''), 'NULL'),
  NULLIF(NULLIF(trim("RackShelf_No"), ''), 'NULL'),
  coalesce(NULLIF(NULLIF(trim("Status"), ''), 'NULL'), 'Available'),
  NULLIF(NULLIF(trim("L_Location"), ''), 'NULL'),
  NULLIF(NULLIF(trim("L_Officer"), ''), 'NULL'),
  NULLIF(NULLIF(trim("L_Date"), ''), 'NULL'),
  NULLIF(NULLIF(trim("e"), ''), 'NULL'),
  NULLIF(NULLIF(trim("Com_Cat"), ''), 'NULL'),
  NULLIF(NULLIF(trim("NumPart"), ''), 'NULL')
FROM old.files_import;

INSERT INTO old."Loan"
SELECT
  NULLIF(NULLIF(trim(replace("Loan_ID", chr(65279), '')), ''), 'NULL')::numeric,
  NULLIF(NULLIF(trim("File_No"), ''), 'NULL'),
  NULLIF(NULLIF(trim("Officer_ID"), ''), 'NULL'),
  CASE
    WHEN trim(coalesce("Date_Issued", '')) IN ('', 'NULL') THEN NULL
    ELSE "Date_Issued"::timestamp
  END,
  CASE
    WHEN trim(coalesce("Date_Returned", '')) IN ('', 'NULL') THEN NULL
    ELSE "Date_Returned"::timestamp
  END,
  NULLIF(NULLIF(trim("Category"), ''), 'NULL'),
  NULLIF(NULLIF(trim("User_ID"), ''), 'NULL')
FROM old.loan_import;

INSERT INTO old."myTable"
SELECT
  NULLIF(NULLIF(trim(replace("PVNo", chr(65279), '')), ''), 'NULL'),
  NULLIF(NULLIF(trim("Name"), ''), 'NULL'),
  NULLIF(NULLIF(trim("OldNo_typed"), ''), 'NULL'),
  NULLIF(NULLIF(trim("OldNo"), ''), 'NULL'),
  NULLIF(NULLIF(trim("NameStandBy"), ''), 'NULL'),
  NULLIF(NULLIF(trim("PVNO_noSpace"), ''), 'NULL')
FROM old.mytable_import;

INSERT INTO old."Officer"
SELECT
  NULLIF(NULLIF(trim(replace("Officer_ID", chr(65279), '')), ''), 'NULL'),
  NULLIF(NULLIF(trim("Name"), ''), 'NULL'),
  NULLIF(NULLIF(trim("Desig"), ''), 'NULL'),
  NULLIF(NULLIF(trim("Branch"), ''), 'NULL')
FROM old.officer_import;

CREATE UNIQUE INDEX IF NOT EXISTS files_file_no_uidx
  ON old."Files"("File_No") WHERE "File_No" IS NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS company_com_no_uidx
  ON old."Company"("Com_No") WHERE "Com_No" IS NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS officer_id_uidx
  ON old."Officer"("Officer_ID") WHERE "Officer_ID" IS NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS loan_id_uidx
  ON old."Loan"("Loan_ID") WHERE "Loan_ID" IS NOT NULL;
CREATE INDEX IF NOT EXISTS files_com_no_idx ON old."Files"("Com_No");
CREATE INDEX IF NOT EXISTS files_status_idx ON old."Files"("Status");
CREATE INDEX IF NOT EXISTS loan_file_no_idx ON old."Loan"("File_No");
CREATE INDEX IF NOT EXISTS loan_active_file_idx
  ON old."Loan"("File_No", "Loan_ID" DESC) WHERE "Date_Returned" IS NULL;
CREATE INDEX IF NOT EXISTS loan_officer_idx ON old."Loan"("Officer_ID");
CREATE INDEX IF NOT EXISTS loan_dates_idx ON old."Loan"("Date_Issued" DESC, "Date_Returned");

SELECT setval(
  'tracking.legacy_loan_id_seq',
  greatest(coalesce((SELECT max("Loan_ID") FROM old."Loan"), 0) + 1, 1)::bigint,
  false
);

ANALYZE old."Files";
ANALYZE old."Company";
ANALYZE old."Loan";
ANALYZE old."Officer";

SELECT
  (SELECT count(*) FROM old."Files") AS files,
  (SELECT count(*) FROM old."Company") AS companies,
  (SELECT count(*) FROM old."Loan") AS loans,
  (SELECT count(*) FROM old."Officer") AS officers,
  (SELECT count(*) FROM old."Officer_File") AS officer_file_ranges;
