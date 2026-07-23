CREATE DATABASE filetrackingsystem;

-- ============================================================
-- FILE TRACKING SYSTEM - OLD DATA SCHEMA
-- Database: filetrackingsystem
-- Schema: old
-- ============================================================

CREATE SCHEMA IF NOT EXISTS old;

DROP TABLE IF EXISTS old."Users";

CREATE TABLE old."Users" (
    "User_ID" VARCHAR(50) PRIMARY KEY,
    "Passwrd" VARCHAR(100) NOT NULL,
    "AccLevel" VARCHAR(30) NOT NULL
);

INSERT INTO old."Users" ("User_ID", "Passwrd", "AccLevel") VALUES
('Kasun', '1234', 'Admin'),
('Kelum', 'apple', 'Admin'),
('milani', 'thilina', 'Admin'),
('saman', '1311', 'Admin'),
('u', 'u', 'Operator'),
('user', 'user', 'Operator');

SELECT * FROM old."Users";

-- ============================================================
-- 2. OFFICER FILE TABLE
-- ============================================================

DROP TABLE IF EXISTS old."Officer_File";

CREATE TABLE old."Officer_File" (
    "Officer_ID" INTEGER,
    "Com_Cat" VARCHAR(50),
    "Range_From" INTEGER,
    "Range_To" INTEGER
);

INSERT INTO old."Officer_File"
("Officer_ID", "Com_Cat", "Range_From", "Range_To")
VALUES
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


-- ============================================================
-- CHECK DATA
-- ============================================================

SELECT * FROM old."Users";

SELECT * FROM old."Officer_File";

-- ============================================================
-- FILE TRACKING SYSTEM - OLD OFFICER TABLE
-- Database: filetrackingsystem
-- Schema: old
-- Table: Officer
-- ============================================================

CREATE SCHEMA IF NOT EXISTS old;

DROP TABLE IF EXISTS old."Officer";

CREATE TABLE old."Officer" (
    "Officer_ID" VARCHAR(20),
    "Name" VARCHAR(150),
    "Desig" VARCHAR(150),
    "Branch" VARCHAR(200)
);

INSERT INTO old."Officer"
("Officer_ID", "Name", "Desig", "Branch")
VALUES
(NULL, NULL, NULL, NULL),
('01', 'D.K.Hettiarachchi', '', 'ROC'),
('02', 'Mrs.Rohini Wijesuriya', '', 'ROC'),
('03', 'Mr.Bandara', 'Accountant', 'Accounts'),
('04', 'Mr.Siriwardena', 'Registrar General of companies', 'ROC-RGC'),
('05', 'Mrs.Harshani', 'AR II', 'ROC'),
('06', 'Mrs.Dharmakeerthi', 'AR III', 'ROC'),
('07', 'Mr.Pandithasundera', 'AR IV', 'ROC'),
('08', 'Mr.Leelawansa', '', 'Administrative'),
('09', 'S Sunil', NULL, 'D'),
('10', 'THANUJA', NULL, 'E'),
('100', 'PATHMINI', NULL, 'C'),
('101', 'BUDDHI', NULL, ''),
('102', 'NIMAL', NULL, 'A'),
('103', 'CHANDI', NULL, ''),
('104', 'SAMAN', NULL, 'B'),
('105', 'INLAND REVENUE', NULL, 'INLAND REVENUE'),
('106', 'P.D.PRIYADARSHANI', NULL, ''),
('107', 'D.A.D.B. BALASURIYA', NULL, 'INTERNAL AUDIT BRANCH- ACCOUNTANT'),
('108', 'NADEESANKA', NULL, 'B'),
('109', 'PRABODHA', NULL, ''),
('11', 'LIYANAGE', NULL, 'B'),
('110', 'FAZY', NULL, 'E'),
('111', 'HARSHA ILUKKUMBURA', NULL, 'E'),
('112', 'KEERTHI', NULL, 'B'),
('113', 'GUNARATHNA', NULL, 'C'),
('114', 'ARUNA SHANTHA', NULL, ''),
('115', 'TARANGA', NULL, 'B'),
('116', 'SUJEEWA', NULL, 'A'),
('117', 'WICKKRAMASINGHA', NULL, ''),
('118', 'WASANA', NULL, ''),
('119', 'SUBASHINI', NULL, 'A'),
('12', 'MALANI', NULL, ''),
('120', 'NILUKA', NULL, ''),
('121', 'CHAMINI', NULL, 'C'),
('122', 'JAYANI', NULL, 'D'),
('123', 'FONSEKA', NULL, 'S/OFF'),
('124', 'DILSHA', NULL, 'D'),
('125', 'USHANI', NULL, 'B'),
('126', 'MRS LAKSHMI', NULL, 'ACCOUNT'),
('127', 'MADU', NULL, 'E'),
('128', 'NAYOMI', NULL, 'A'),
('129', 'MR P.RATHNAYAKA ', 'AR V', 'ROC'),
('13', 'UDARA', NULL, 'C'),
('130', 'MR N.SILWA', 'AR VI', 'ROC'),
('131', 'HARIMANTHAN', NULL, 'E'),
('132', 'LAXMI SANDHAYA', NULL, 'E'),
('133', 'SHAMALI', NULL, 'B'),
('134', 'mr.r r s c rathnayaka ', NULL, 'C'),
('135', 'DILRUKSHI WASANA', NULL, 'A'),
('136', 'DHARMA', NULL, 'C'),
('137', 'MANJU', NULL, 'statistics statistics '),
('138', 'A O ', NULL, 'ADMIN'),
('139', 'DILUMI', NULL, 'D'),
('14', 'MADURANGANI', NULL, ''),
('140', 'BANDARA H P', NULL, 'E'),
('141', 'RAFIKA', NULL, 'C'),
('142', 'KALYANI', NULL, 'B'),
('143', 'DAHANAYAKA ACC.', 'ACC', '4'),
('144', 'MILANI', NULL, 'A'),
('145', 'POORNI', NULL, 'B'),
('146', 'DASUNI AMARATHUNGA', '', 'D'),
('147', 'LASADANI', NULL, 'B'),
('148', 'AYOMA MAHESHIKA', NULL, 'E'),
('149', 'SHANIKA .F', NULL, 'C'),
('15', 'ANUPAMA', NULL, ''),
('150', 'AMITHA UDAYANGANI', NULL, 'B'),
('151', 'PEASHALA RANMINI', NULL, 'C'),
('152', 'CHATHURANGANI SENANAYAKA', NULL, 'A'),
('153', 'SADINI VIDUMALI', NULL, 'E'),
('154', 'MI.LAKSHMI DA', NULL, NULL),
('155', 'JAYAMPATHI', NULL, 'A'),
('156', 'SARITHA', NULL, 'A'),
('157', 'RASHMI', NULL, 'E'),
('158', 'DARSHANI', NULL, 'A'),
('159', 'R.P.P.D.PROMODYA', NULL, 'E'),
('16', 'PRIYANGA', NULL, ''),
('160', 'ATHAUDA', NULL, 'A'),
('161', 'KARIYAWASAM', NULL, NULL),
('162', 'NILANTHI', NULL, 'E'),
('163', 'RASANGI', NULL, 'E'),
('164', 'SANDAY RAJAPAKSHA', NULL, 'C'),
('165', 'E T GUNARATHNA', NULL, 'B'),
('166', 'S GAMAGE', NULL, 'C'),
('167', 'DAMITH RATHNAYAKA', NULL, 'E'),
('168', 'RAJASEKARAN', NULL, 'A'),
('169', 'SHARMILA', NULL, 'C'),
('17', 'SADAMALI PERERA', NULL, 'B'),
('170', 'NADEE', NULL, 'I/A'),
('171', 'SRIPALY', NULL, 'C'),
('175', 'RATHNAYAKE', NULL, 'AR4'),
('176', 'THANUJA CHANDRAMALI', NULL, 'C'),
('177', 'camila kulathunga', NULL, 'c'),
('178', 'SETHUNGA', NULL, 'L'),
('179', 'SRIPALY', NULL, 'C'),
('18', 'CHAMILA', NULL, ''),
('180', 'CHITHRANI MOHOTTI', NULL, 'B'),
('181', 'KUMUDUNI KOTAPOLA', NULL, 'A'),
('182', 'GAYANI MANGULA', NULL, 'E'),
('183', 'VIJERATHNA ', NULL, 'B'),
('184', 'PATHUM SURAWIRA', NULL, 'C'),
('185', 'UDULA ', NULL, 'C'),
('186', 'RE SCAN ONLINE', NULL, 'C'),
('187', 'KOKILA', NULL, 'L'),
('188', 'SAMILA PERERA', NULL, 'C'),
('189', 'ERIKA', NULL, 'N/AP'),
('19', 'MIHIRANGA', NULL, 'I/COU'),
('190', 'B.D.P.DILRUKSHI', NULL, 'E'),
('191', 'SCANING 2021', NULL, NULL),
('192', 'VINURI HERATH', NULL, 'C'),
('193', 'THARUMINI SENARATHNA', NULL, 'D'),
('194', 'RADIKA DILRUKSHI', NULL, 'INPE'),
('195', 'USHANI MADUSHIKA', NULL, 'A'),
('196', 'SUDARMA RAJAPAKSHA', NULL, 'NEME'),
('197', 'THISARU', NULL, 'NEME'),
('198', 'CHANAKYA', NULL, 'E'),
('20', 'ROSHAN', NULL, 'PROCECUTION BRANCH'),
('200', 'BAINDING-harsha', NULL, ''),
('201', 'YOGESH', NULL, 'A'),
('202', 'RC SIR MR.SANJEEWA DISANAYAKA', NULL, NULL),
('203', 'PUSHPALAL', NULL, 'B'),
('204', 'UPUL PUSHPAKUMARA', NULL, 'B'),
('205', 'HASINTHIKA', NULL, 'B'),
('206', 'ANUSHA WIJEWARDHANA', NULL, 'A'),
('207', 'SANDAMALI DESHABANDU', NULL, 'B'),
('208', 'SUCHANI', NULL, NULL),
('209', 'LAKSHI ALWIS', NULL, 'E'),
('21', 'CHANDRA', NULL, ''),
('210', 'GANGANI KURUPPUMULLAGE', NULL, 'A'),
('211', 'N S LAKSHIKA ', NULL, 'L'),
('212', 'MADHUKA SANDAMALI', NULL, NULL),
('213', 'PRIYANKARA', NULL, 'S'),
('214', 'SHIYONA', NULL, 'IT'),
('215', 'P.G.WANNIARACHCHI', NULL, NULL),
('216', 'MAHESH JAYATHILAKE', NULL, NULL),
('217', 'ANURA WICKRAMASINGHE', NULL, NULL),
('218', 'JEEWANI', NULL, NULL),
('219', 'MRS.N BALASURIYA', NULL, 'ACOUNT'),
('22', 'UDAYA KUMARI', NULL, ''),
('220', 'MADUWANTHI', NULL, 'A'),
('221', 'SHIROMI RAJAPAKSHA', NULL, 'COPY'),
('222', 'DUMINDU MADHURANGA', NULL, NULL),
('223', 'K G K ANURADI', NULL, 'F'),
('224', 'WATHSALA', NULL, 'IT'),
('225', 'ANUJA ', NULL, 'IT'),
('226', 'ANURADHI', NULL, NULL),
('227', 'RAVINDI', NULL, NULL),
('228', 'MR.KEERTHI SIRIWARDHANA', NULL, NULL),
('229', 'MAHESHI KUMARASINGHE', NULL, NULL),
('23', 'DEEPTHI KUMARASINGHA', NULL, 'I- COUNTER'),
('230', NULL, NULL, NULL),
('24', 'Robert', NULL, 'PROCECUTION BRANCH'),
('25', 'Mr.Sisira', NULL, 'ROC'),
('250', 'SHIROMI WIKARAMASINGHE', NULL, 'C'),
('251', 'LASHEN DE SILVA', NULL, NULL),
('252', 'AJITH KITHSIRI', NULL, NULL),
('253', 'DILRUKSHI GAMAGE', NULL, NULL),
('26', 'Gamini', NULL, 'procecution'),
('260', 'WASANGA MIS', NULL, 'A'),
('261', 'OMESHA ', NULL, NULL),
('262', 'SACHINI SEWWANDI', NULL, NULL),
('263', 'ANUSHA FONSEKA', NULL, NULL),
('264', 'DILEEPA MADHUSHANI', NULL, NULL),
('265', 'DINESH MADHUSHAN', NULL, NULL),
('266', 'NAYANA UDEYANGANI', NULL, NULL),
('267', 'THILINI AMARASINGHE', NULL, NULL),
('268', 'UPEKSHA DILRUKSHI', NULL, NULL),
('269', 'KASUN PERERA', NULL, NULL),
('27', 'Kamal', NULL, 'N/A'),
('270', 'THUSHAN BOPITIYA', NULL, NULL),
('271', 'DHANUSHKA NELUM', NULL, NULL),
('272', 'SADINI WIJESINGHE', NULL, NULL),
('273', 'CHATHURIKA LAKMALI', NULL, NULL),
('274', 'CHANDI UNDUPITIYA', NULL, NULL),
('275', 'ISHANI JAYASOORIYA', NULL, NULL),
('276', 'PRASHAN WANNIARACHCHI', NULL, NULL),
('28', 'SAMANPRIYA', NULL, ''),
('29', 'DEEPIKA', NULL, ''),
('30', 'KUMUDUNI', NULL, ''),
('31', 'Piuma Kotapola', NULL, 'A'),
('32', 'VIGITHA', NULL, ''),
('33', 'SANDAMALI', NULL, 'E'),
('34', 'AYESHA', NULL, 'D'),
('35', 'IMALI', NULL, ''),
('37', 'RUWAN UDAYA KUMARA', NULL, 'B'),
('38', 'HARSHA NANAYAKKARA', NULL, ''),
('39', 'TEJA', NULL, ''),
('40', 'HEMANTHI MADURANGANI', NULL, ''),
('41', 'UDAYA KUMARI', NULL, ''),
('42', 'GAYATHRI', NULL, ''),
('43', 'MADU NILUPULEE FANANDO', NULL, 'S/OFF'),
('44', 'DINUKSHI SAMARAKOON', NULL, 'E'),
('45', 'SARANGA SHAMALEE', NULL, ''),
('46', 'RUVEENA', NULL, ''),
('47', 'GANGA LAKMALI', NULL, 'D'),
('48', 'mr.HESHAN', NULL, NULL),
('49', 'GAYANI', NULL, NULL),
('50', 'MADUSHA KUMARI', NULL, 'A'),
('51', 'GOV AUDIT BRANCH', NULL, 'GOV AUDIT'),
('52', 'INDRANI WICKRAMATUNGA', NULL, NULL),
('53', 'MANOJI DE ZOYSA', NULL, NULL),
('54', 'HASITHA', NULL, NULL),
('55', 'ANUSHA NILANTHI', NULL, NULL),
('56', 'NURESHI', NULL, ''),
('57', 'NAYANA', NULL, ''),
('58', 'KARUNIKA JAYAKADUWA', NULL, ''),
('59', 'SAMARASINGHA', NULL, ''),
('60', 'ROHITHA', NULL, ''),
('61', 'PATHIRAJA', '', 'A'),
('62', 'VICHITHRA CHULANGANI', NULL, ''),
('63', 'NIROSHA GAYANI', NULL, 'D'),
('64', 'SERCH', NULL, 'F'),
('65', 'UDAYAMALA', NULL, ''),
('66', 'DEVIKA PRIYANTHI', NULL, 'C'),
('67', 'T D MADUWANTHI', NULL, 'PROCECUTION BRANCH'),
('68', 'KUSUM KUMARI', NULL, 'E'),
('69', 'AMA SENAVIRATHNA', NULL, 'INTERNAL AUDIT'),
('70', 'SAMANTHIKA', NULL, ''),
('71', 'PRADEEP WIJESINGHE', NULL, 'PROCECUTION BRANCH'),
('72', 'Prabath Batepola', NULL, ''),
('73', 'Buddika', NULL, ''),
('74', 'MALKANTHI', NULL, 'C'),
('75', 'CHATHURANI', NULL, 'D'),
('76', 'SAJINI', NULL, 'E'),
('77', 'RUWANTHI', NULL, ''),
('78', 'MALMI', NULL, ''),
('79', 'KRISHANTHI', NULL, ''),
('80', 'RUWANDIKA', NULL, ''),
('81', 'JAYAMINI', NULL, ''),
('82', 'Priyanthi', NULL, NULL),
('83', 'CHATHURA', NULL, 'E'),
('84', 'Amitha', NULL, ''),
('85', 'jayantha', NULL, ''),
('86', 'scan 2019 ', NULL, NULL),
('87', 'DULANI LEELANANDA', NULL, NULL),
('89', 'T LAKSHMI', NULL, ''),
('90', 'INTERNAL AUDIT BRANCH', NULL, 'INTERNAL ADIT'),
('91', 'KUSITHA', NULL, 'B'),
('92', 'PALITHA', NULL, 'B'),
('93', 'WUNALITH', NULL, 'B'),
('94', 'DHARMAWATHI', NULL, ''),
('95', 'PAVITHRA', NULL, ''),
('96', 'DHANANJI', NULL, 'S/OFF'),
('97', 'DEWARAJA', NULL, 'S/OFF'),
('98', 'NILANI', NULL, ''),
('99', 'JANAKI', NULL, 'SAMITHI');

-- Check data
SELECT COUNT(*) AS officer_count
FROM old."Officer";

SELECT *
FROM old."Officer"
ORDER BY "Officer_ID" NULLS FIRST;





















--------------------     CSV IMPORTS





-- ============================================================
-- Schema: old
-- Permanent table: myTable
-- Staging table: myTable_Import
-- ============================================================

CREATE SCHEMA IF NOT EXISTS old;

-- Drop old staging table if exists
DROP TABLE IF EXISTS old."myTable_Import";

-- Drop final table if you want to recreate it
DROP TABLE IF EXISTS old."myTable";

-- ============================================================
-- Temporary/Staging import table
-- Use this table to import CSV first
-- ============================================================

CREATE TABLE old."myTable_Import" (
    "PVNo" TEXT,
    "Name" TEXT,
    "OldNo_typed" TEXT,
    "OldNo" TEXT,
    "NameStandBy" TEXT,
    "PVNO_noSpace" TEXT
);

-- ============================================================
-- Permanent final table
-- Cleaned data will be inserted here
-- ============================================================

CREATE TABLE old."myTable" (
    "PVNo" TEXT,
    "Name" TEXT,
    "OldNo_typed" TEXT,
    "OldNo" TEXT,
    "NameStandBy" TEXT,
    "PVNO_noSpace" TEXT
);

INSERT INTO old."myTable"
("PVNo", "Name", "OldNo_typed", "OldNo", "NameStandBy", "PVNO_noSpace")
SELECT
    NULLIF(NULLIF(TRIM(REPLACE("PVNo", chr(65279), '')), ''), 'NULL'),
    NULLIF(NULLIF(TRIM("Name"), ''), 'NULL'),
    NULLIF(NULLIF(TRIM("OldNo_typed"), ''), 'NULL'),
    NULLIF(NULLIF(TRIM("OldNo"), ''), 'NULL'),
    NULLIF(NULLIF(TRIM("NameStandBy"), ''), 'NULL'),
    NULLIF(NULLIF(TRIM("PVNO_noSpace"), ''), 'NULL')
FROM old."myTable_Import";

-- ============================================================
-- Schema: old
-- Permanent table: Company
-- Staging table: Company_Import
-- ============================================================

CREATE SCHEMA IF NOT EXISTS old;

-- Drop staging table if already exists
DROP TABLE IF EXISTS old."Company_Import";

-- Drop final table if you want to recreate it
DROP TABLE IF EXISTS old."Company";

-- ============================================================
-- Staging/import table
-- Import CSV data into this table first
-- ============================================================

CREATE TABLE old."Company_Import" (
    "Com_No" TEXT,
    "Com_Name" TEXT,
    "Reg_Date" TEXT,
    "Com_Cat" TEXT,
    "NumPart" TEXT,
    "Remark" TEXT,
    "OldName" TEXT,
    "Rereg" TEXT
);

-- ============================================================
-- Permanent final table
-- Cleaned data will be inserted here
-- ============================================================

CREATE TABLE old."Company" (
    "Com_No" TEXT,
    "Com_Name" TEXT,
    "Reg_Date" TEXT,
    "Com_Cat" TEXT,
    "NumPart" TEXT,
    "Remark" TEXT,
    "OldName" TEXT,
    "Rereg" TEXT
);

INSERT INTO old."Company"
("Com_No", "Com_Name", "Reg_Date", "Com_Cat", "NumPart", "Remark", "OldName", "Rereg")
SELECT
    NULLIF(NULLIF(TRIM(REPLACE("Com_No", chr(65279), '')), ''), 'NULL'),
    NULLIF(NULLIF(TRIM("Com_Name"), ''), 'NULL'),
    NULLIF(NULLIF(TRIM("Reg_Date"), ''), 'NULL'),
    NULLIF(NULLIF(TRIM("Com_Cat"), ''), 'NULL'),
    NULLIF(NULLIF(TRIM("NumPart"), ''), 'NULL'),
    NULLIF(NULLIF(TRIM("Remark"), ''), 'NULL'),
    NULLIF(NULLIF(TRIM("OldName"), ''), 'NULL'),
    NULLIF(NULLIF(TRIM("Rereg"), ''), 'NULL')
FROM old."Company_Import";

-- ============================================================
-- Schema: old
-- Permanent table: Files
-- Staging table: Files_Import
-- ============================================================

CREATE SCHEMA IF NOT EXISTS old;

-- Drop staging table if already exists
DROP TABLE IF EXISTS old."Files_Import";

-- Drop final table if you want to recreate it
DROP TABLE IF EXISTS old."Files";

-- ============================================================
-- Staging/import table
-- Import CSV data into this table first
-- ============================================================

CREATE TABLE old."Files_Import" (
    "File_No" TEXT,
    "Com_No" TEXT,
    "Date_Issued" TEXT,
    "RackShelf_No" TEXT,
    "Status" TEXT,
    "L_Location" TEXT,
    "L_Officer" TEXT,
    "L_Date" TEXT,
    "e" TEXT,
    "Com_Cat" TEXT,
    "NumPart" TEXT
);

-- ============================================================
-- Permanent final table
-- Cleaned data will be inserted here
-- ============================================================

CREATE TABLE old."Files" (
    "File_No" TEXT,
    "Com_No" TEXT,
    "Date_Issued" TEXT,
    "RackShelf_No" TEXT,
    "Status" TEXT,
    "L_Location" TEXT,
    "L_Officer" TEXT,
    "L_Date" TEXT,
    "e" TEXT,
    "Com_Cat" TEXT,
    "NumPart" TEXT
);

INSERT INTO old."Files"
("File_No", "Com_No", "Date_Issued", "RackShelf_No", "Status",
 "L_Location", "L_Officer", "L_Date", "e", "Com_Cat", "NumPart")
SELECT
    NULLIF(NULLIF(TRIM(REPLACE("File_No", chr(65279), '')), ''), 'NULL'),
    NULLIF(NULLIF(TRIM("Com_No"), ''), 'NULL'),
    NULLIF(NULLIF(TRIM("Date_Issued"), ''), 'NULL'),
    NULLIF(NULLIF(TRIM("RackShelf_No"), ''), 'NULL'),
    NULLIF(NULLIF(TRIM("Status"), ''), 'NULL'),
    NULLIF(NULLIF(TRIM("L_Location"), ''), 'NULL'),
    NULLIF(NULLIF(TRIM("L_Officer"), ''), 'NULL'),
    NULLIF(NULLIF(TRIM("L_Date"), ''), 'NULL'),
    NULLIF(NULLIF(TRIM("e"), ''), 'NULL'),
    NULLIF(NULLIF(TRIM("Com_Cat"), ''), 'NULL'),
    NULLIF(NULLIF(TRIM("NumPart"), ''), 'NULL')
FROM old."Files_Import";

CREATE SCHEMA IF NOT EXISTS old;

DROP TABLE IF EXISTS old."Loan_Import";
DROP TABLE IF EXISTS old."Loan";

-- Temporary/staging table for CSV import
CREATE TABLE old."Loan_Import" (
    "Loan_ID" TEXT,
    "File_No" TEXT,
    "Officer_ID" TEXT,
    "Date_Issued" TEXT,
    "Date_Returned" TEXT,
    "Category" TEXT,
    "User_ID" TEXT
);

-- Permanent final table
CREATE TABLE old."Loan" (
    "Loan_ID" NUMERIC NOT NULL,
    "File_No" VARCHAR NOT NULL,
    "Officer_ID" VARCHAR,
    "Date_Issued" TIMESTAMP,
    "Date_Returned" TIMESTAMP,
    "Category" VARCHAR,
    "User_ID" VARCHAR
);

INSERT INTO old."Loan"
("Loan_ID", "File_No", "Officer_ID", "Date_Issued", "Date_Returned", "Category", "User_ID")
SELECT
    NULLIF(NULLIF(TRIM(REPLACE("Loan_ID", chr(65279), '')), ''), 'NULL')::NUMERIC,
    NULLIF(NULLIF(TRIM("File_No"), ''), 'NULL'),
    NULLIF(NULLIF(TRIM("Officer_ID"), ''), 'NULL'),

    CASE
        WHEN NULLIF(NULLIF(TRIM("Date_Issued"), ''), 'NULL') IS NULL THEN NULL
        ELSE NULLIF(NULLIF(TRIM("Date_Issued"), ''), 'NULL')::TIMESTAMP
    END,

    CASE
        WHEN NULLIF(NULLIF(TRIM("Date_Returned"), ''), 'NULL') IS NULL THEN NULL
        ELSE NULLIF(NULLIF(TRIM("Date_Returned"), ''), 'NULL')::TIMESTAMP
    END,

    NULLIF(NULLIF(TRIM("Category"), ''), 'NULL'),
    NULLIF(NULLIF(TRIM("User_ID"), ''), 'NULL')
FROM old."Loan_Import";


-- there are 35 files that have empty fields in File_No table. enable null for those
ALTER TABLE old."Loan"
ALTER COLUMN "File_No" DROP NOT NULL;

SELECT COUNT(*) AS loan_count
FROM old."Loan";
SELECT COUNT(*) AS loan_count
FROM old."Loan_Import";
SELECT * FROM old."Loan";



----------------        details of new tables and schemas on postgresql




/* ============================================================
   POSTGRESQL / PGADMIN DATABASE STRUCTURE CHECKING SCRIPT
   This script shows:
   1. All schemas
   2. All tables
   3. All columns with data types
   4. Columns of old."Loan" table
   5. Estimated row count of all tables
   6. Exact row count of important old schema tables
   7. First 20 rows from old."Loan"
   ============================================================ */


/* ------------------------------------------------------------
   1. Show all schemas in the PostgreSQL database
   ------------------------------------------------------------ */
SELECT 
    schema_name
FROM information_schema.schemata
ORDER BY schema_name;


/* ------------------------------------------------------------
   2. Show all user-created tables with schema names
   This excludes PostgreSQL system schemas
   ------------------------------------------------------------ */
SELECT 
    table_schema,
    table_name
FROM information_schema.tables
WHERE table_type = 'BASE TABLE'
  AND table_schema NOT IN ('pg_catalog', 'information_schema')
ORDER BY 
    table_schema, 
    table_name;


/* ------------------------------------------------------------
   3. Show all columns, data types, nullable status
   This gives full table structure for the PostgreSQL database
   ------------------------------------------------------------ */
SELECT 
    table_schema,
    table_name,
    column_name,
    ordinal_position,
    data_type,
    character_maximum_length,
    numeric_precision,
    numeric_scale,
    is_nullable
FROM information_schema.columns
WHERE table_schema NOT IN ('pg_catalog', 'information_schema')
ORDER BY 
    table_schema, 
    table_name, 
    ordinal_position;


/* ------------------------------------------------------------
   4. Show columns only for old."Loan" table
   Important:
   Table name is "Loan" with capital L,
   so PostgreSQL needs double quotes when selecting data.
   ------------------------------------------------------------ */
SELECT 
    column_name,
    data_type,
    character_maximum_length,
    numeric_precision,
    numeric_scale,
    is_nullable
FROM information_schema.columns
WHERE table_schema = 'old'
  AND table_name = 'Loan'
ORDER BY ordinal_position;


/* ------------------------------------------------------------
   5. Show estimated row count of all user tables
   This is fast, but count is approximate
   ------------------------------------------------------------ */
SELECT 
    schemaname AS schema_name,
    relname AS table_name,
    n_live_tup AS estimated_row_count
FROM pg_stat_user_tables
ORDER BY 
    schemaname, 
    relname;


/* ------------------------------------------------------------
   6. Exact row counts for your old schema tables
   These are accurate counts
   ------------------------------------------------------------ */
SELECT 'old.Users' AS table_name, COUNT(*) AS row_count
FROM old."Users"

UNION ALL

SELECT 'old.Officer_File' AS table_name, COUNT(*) AS row_count
FROM old."Officer_File"

UNION ALL

SELECT 'old.Officer' AS table_name, COUNT(*) AS row_count
FROM old."Officer"

UNION ALL

SELECT 'old.Company' AS table_name, COUNT(*) AS row_count
FROM old."Company"

UNION ALL

SELECT 'old.Files' AS table_name, COUNT(*) AS row_count
FROM old."Files"

UNION ALL

SELECT 'old.Loan' AS table_name, COUNT(*) AS row_count
FROM old."Loan";


/* ------------------------------------------------------------
   7. Show first 20 rows from old."Loan"
   ------------------------------------------------------------ */
SELECT *
FROM old."Loan"
LIMIT 20;


/* ------------------------------------------------------------
   8. Count empty / NULL File_No values in old."Loan"
   ------------------------------------------------------------ */
SELECT COUNT(*) AS empty_file_no_count
FROM old."Loan"
WHERE "File_No" IS NULL
   OR TRIM("File_No") = ''
   OR UPPER(TRIM("File_No")) = 'NULL';


/* ------------------------------------------------------------
   9. Show rows where File_No is missing
   ------------------------------------------------------------ */
SELECT *
FROM old."Loan"
WHERE "File_No" IS NULL
   OR TRIM("File_No") = ''
   OR UPPER(TRIM("File_No")) = 'NULL'
LIMIT 20;
