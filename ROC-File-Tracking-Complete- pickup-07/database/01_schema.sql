\set ON_ERROR_STOP on

CREATE SCHEMA IF NOT EXISTS old;
CREATE SCHEMA IF NOT EXISTS tracking;

CREATE TABLE IF NOT EXISTS old."Users" (
  "User_ID" varchar(50) PRIMARY KEY,
  "Passwrd" varchar(100) NOT NULL,
  "AccLevel" varchar(30) NOT NULL
);

CREATE TABLE IF NOT EXISTS old."Officer_File" (
  "Officer_ID" integer,
  "Com_Cat" varchar(50),
  "Range_From" integer,
  "Range_To" integer
);

CREATE TABLE IF NOT EXISTS old.officer_import (
  "Officer_ID" text,
  "Name" text,
  "Desig" text,
  "Branch" text
);

CREATE TABLE IF NOT EXISTS old."Officer" (
  "Officer_ID" text,
  "Name" text,
  "Desig" text,
  "Branch" text
);

CREATE TABLE IF NOT EXISTS old.company_import (
  "Com_No" text,
  "Com_Name" text,
  "Reg_Date" text,
  "Com_Cat" text,
  "NumPart" text,
  "Remark" text,
  "OldName" text,
  "Rereg" text
);

CREATE TABLE IF NOT EXISTS old."Company" (
  "Com_No" text,
  "Com_Name" text,
  "Reg_Date" text,
  "Com_Cat" text,
  "NumPart" text,
  "Remark" text,
  "OldName" text,
  "Rereg" text
);

CREATE TABLE IF NOT EXISTS old.files_import (
  "File_No" text,
  "Com_No" text,
  "Date_Issued" text,
  "RackShelf_No" text,
  "Status" text,
  "L_Location" text,
  "L_Officer" text,
  "L_Date" text,
  "e" text,
  "Com_Cat" text,
  "NumPart" text
);

CREATE TABLE IF NOT EXISTS old."Files" (
  "File_No" text,
  "Com_No" text,
  "Date_Issued" text,
  "RackShelf_No" text,
  "Status" text,
  "L_Location" text,
  "L_Officer" text,
  "L_Date" text,
  "e" text,
  "Com_Cat" text,
  "NumPart" text
);

CREATE TABLE IF NOT EXISTS old.loan_import (
  "Loan_ID" text,
  "File_No" text,
  "Officer_ID" text,
  "Date_Issued" text,
  "Date_Returned" text,
  "Category" text,
  "User_ID" text
);

CREATE TABLE IF NOT EXISTS old."Loan" (
  "Loan_ID" numeric,
  "File_No" text,
  "Officer_ID" text,
  "Date_Issued" timestamp,
  "Date_Returned" timestamp,
  "Category" text,
  "User_ID" text
);

CREATE TABLE IF NOT EXISTS old.mytable_import (
  "PVNo" text,
  "Name" text,
  "OldNo_typed" text,
  "OldNo" text,
  "NameStandBy" text,
  "PVNO_noSpace" text
);

CREATE TABLE IF NOT EXISTS old."myTable" (
  "PVNo" text,
  "Name" text,
  "OldNo_typed" text,
  "OldNo" text,
  "NameStandBy" text,
  "PVNO_noSpace" text
);

INSERT INTO old."Users"("User_ID", "Passwrd", "AccLevel") VALUES
  ('Kasun', '1234', 'Admin'),
  ('Kelum', 'apple', 'Admin'),
  ('milani', 'thilina', 'Admin'),
  ('saman', '1311', 'Admin'),
  ('u', 'u', 'Operator'),
  ('user', 'user', 'Operator')
ON CONFLICT ("User_ID") DO NOTHING;

TRUNCATE old."Officer_File";
INSERT INTO old."Officer_File"("Officer_ID", "Com_Cat", "Range_From", "Range_To") VALUES
(NULL, 'PV', 1, 2704),
(100, '_0', 0, 0),
(112, 'PB', 1376, 1500),
(112, 'PB', 4826, 4991),
(112, 'PQ', 188, 204),
(112, 'PV', 16996, 18540),
(112, 'PV', 116716, 121871),
(112, 'PV', 205474, 208210),
(115, 'PB', 1251, 1375),
(115, 'PB', 4660, 4825),
(115, 'PQ', 171, 187),
(115, 'PV', 15451, 16995),
(115, 'PV', 111560, 116715),
(115, 'PV', 208211, 210947),
(119, 'PB', 126, 250),
(119, 'PB', 3166, 3331),
(119, 'PQ', 18, 34),
(119, 'PV', 1546, 3090),
(119, 'PV', 65156, 70311),
(119, 'PV', 232844, 235580),
(128, 'PB', 1001, 1125),
(128, 'PB', 4328, 4493),
(128, 'PQ', 137, 153),
(128, 'PV', 12361, 13905),
(128, 'PV', 101248, 106403),
(128, 'PV', 213685, 216421),
(144, 'PB', 751, 875),
(144, 'PB', 3996, 4161),
(144, 'PQ', 103, 119),
(144, 'PV', 9273, 10815),
(144, 'PV', 90936, 96091),
(144, 'PV', 219159, 221895),
(145, 'PB', 1626, 1743),
(145, 'PB', 5158, 5315),
(145, 'PQ', 222, 233),
(145, 'PV', 20086, 21629),
(145, 'PV', 127028, 132181),
(145, 'PV', 200000, 202736),
(155, 'PB', 1501, 1625),
(155, 'PB', 4992, 5157),
(155, 'PQ', 205, 221),
(155, 'PV', 18541, 20085),
(155, 'PV', 121872, 127027),
(155, 'PV', 202737, 205473),
(156, 'PB', 376, 500),
(156, 'PB', 3498, 3663),
(156, 'PQ', 52, 68),
(156, 'PV', 4636, 6180),
(156, 'PV', 75468, 80623),
(156, 'PV', 227370, 230106),
(158, 'PB', 501, 625),
(158, 'PB', 3664, 3829),
(158, 'PQ', 69, 85),
(158, 'PV', 6181, 7725),
(158, 'PV', 80624, 85779),
(158, 'PV', 224633, 227369),
(160, 'PB', 251, 375),
(160, 'PB', 3332, 3497),
(160, 'PQ', 35, 51),
(160, 'PV', 3091, 4635),
(160, 'PV', 70312, 75467),
(160, 'PV', 230107, 232843),
(165, 'GA', 201, 3500),
(165, 'GL', 1, 104),
(165, 'GL', 2001, 3000),
(165, 'J', 301, 320),
(165, 'N(A)', 1, 2000),
(165, 'N(EPV/P)', 1, 752),
(165, 'N(PBG)', 1, 1000),
(181, 'PB', 876, 1000),
(181, 'PB', 4162, 4327),
(181, 'PQ', 120, 136),
(181, 'PV', 10816, 12360),
(181, 'PV', 96092, 101247),
(181, 'PV', 216422, 219158),
(195, 'PB', 626, 750),
(195, 'PB', 3830, 3995),
(195, 'PQ', 86, 102),
(195, 'PV', 7726, 9270),
(195, 'PV', 85780, 90935),
(195, 'PV', 221896, 224632),
(204, 'PV', 300, 9000),
(207, 'PV', 300, 900),
(50, 'PB', 1, 125),
(50, 'PB', 3000, 3165),
(50, 'PQ', 1, 17),
(50, 'PV', 1, 1545),
(50, 'PV', 60000, 65155),
(50, 'PV', 235581, 238214),
(63, 'F', 1, 5000),
(63, 'FC', 1, 5000),
(63, 'NF', 1, 1000),
(63, 'NO', 1, 1000),
(63, 'O', 1, 1000),
(63, 'OC', 1, 100),
(91, 'PB', 1126, 1250),
(91, 'PQ', 154, 170),
(91, 'PV', 4494, 4659),
(91, 'PV', 13906, 15450),
(91, 'PV', 106404, 111559),
(91, 'PV', 210948, 213684);

CREATE TABLE IF NOT EXISTS tracking.user_profiles (
  user_id text PRIMARY KEY,
  display_name text,
  department text,
  email text,
  role text NOT NULL DEFAULT 'employee',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE tracking.user_profiles
  ADD COLUMN IF NOT EXISTS updated_at timestamptz NOT NULL DEFAULT now();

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
