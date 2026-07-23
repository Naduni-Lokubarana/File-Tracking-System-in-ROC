# ROC File Tracking System — Step-by-Step Run Guide

This package already contains the complete supplied ROC database CSV files and the application code. The first-time setup script creates PostgreSQL tables, imports all records, creates indexes, configures the backend, and installs Node.js packages.

## A. Install the required software

Install these before opening the project:

1. **PostgreSQL** with pgAdmin and Command Line Tools.
2. **Node.js LTS**.
3. **VS Code** is optional.

During PostgreSQL installation, remember the password you create for the `postgres` user.

After installation, restart Windows once so the `psql` and `npm` commands are available.

## B. Extract the system

1. Extract the ZIP file.
2. Move the extracted folder to a simple location, for example:

```text
D:\ROC-File-Tracking
```

Do not run the application directly from inside the ZIP file.

## C. Complete the first-time setup

1. Open the extracted project folder.
2. Double-click:

```text
SETUP_FIRST_TIME.bat
```

3. Enter the PostgreSQL password for the `postgres` user when requested.
4. Keep the window open until it displays:

```text
Complete setup finished.
```

The script performs all of these tasks:

- creates the `filetrackingsystem` PostgreSQL database;
- creates the `old` and `tracking` schemas;
- imports the complete Company, Files, Loan, Officer, Officer_File, and myTable data;
- builds indexes for fast searching;
- creates `server\.env` with your database settings;
- creates a random JWT login secret;
- installs the Node.js packages.

The Loan CSV contains more than one million records, so the import is the largest step.

## D. Start the complete system

1. Double-click:

```text
START_SYSTEM.bat
```

2. Leave the terminal window open.
3. Open this address in Chrome or Edge:

```text
http://localhost:5173
```

The backend health-check address is:

```text
http://localhost:5000/api/health
```

A successful health response shows `"ok": true` and nonzero database counts.

## E. Initial login accounts

Management account:

```text
Username: Kasun
Password: 1234
```

Employee account:

```text
Username: user
Password: user
```

Management users can create new accounts. New account passwords are stored as bcrypt hashes. The supplied legacy accounts remain compatible with their existing passwords.

## F. Confirm the database in pgAdmin

1. Open pgAdmin.
2. Expand **Servers**.
3. Expand your PostgreSQL server.
4. Expand **Databases**.
5. Open **filetrackingsystem**.
6. Expand **Schemas**.

You should see:

```text
old
tracking
```

Open **Query Tool** for `filetrackingsystem` and run:

```sql
SELECT
  (SELECT count(*) FROM old."Company") AS companies,
  (SELECT count(*) FROM old."Files") AS files,
  (SELECT count(*) FROM old."Loan") AS "fileRecords",
  (SELECT count(*) FROM old."Officer") AS officers,
  (SELECT count(*) FROM old."Officer_File") AS officer_file_ranges;
```

Expected counts are:

```text
companies: 166035
files: 178166
fileRecords: 1020864
officers: 245
officer_file_ranges: 101
```

You can also run the supplied file:

```text
database\verify_database.sql
```

## G. What is included in the completed system

### Employee functions

- secure login session;
- search the full file/company database;
- see current availability, including active legacy file records;
- request an available file;
- view personal requests;
- cancel pending requests;
- submit pickup-person name, NIC, phone, department, and notes.

### Management functions

- view and search all requests;
- approve or reject requests;
- issue files only after pickup details are recorded;
- mark issued files as returned;
- search the complete legacy file history;
- filter active legacy file records;
- add files and company records;
- create employee or management users;
- view the audit log.

### Database tables used

- `old."Company"` — company records;
- `old."Files"` — file catalog and rack/shelf locations;
- `old."Loan"` — complete historical and current file movement records;
- `old."Officer"` — officer details;
- `old."Officer_File"` — officer category/range assignments;
- `old."myTable"` — legacy file/company number mapping;
- `old."Users"` — login accounts;
- `tracking.borrow_requests` — new request workflow;
- `tracking.user_profiles` — names, departments, roles, and emails;
- `tracking.audit_logs` — system activity history.

## H. Common errors and fixes

### `psql.exe was not found`

PostgreSQL Command Line Tools are missing or not on PATH.

Check for a folder similar to:

```text
C:\Program Files\PostgreSQL\17\bin
```

The version number may be different. Reinstall PostgreSQL with Command Line Tools selected, or add its `bin` folder to Windows PATH.

### `password authentication failed for user postgres`

The password entered during setup is not the PostgreSQL password. Run `SETUP_FIRST_TIME.bat` again and enter the correct password.

You can also edit:

```text
server\.env
```

and correct `PG_PASSWORD`.

### `npm is not recognized`

Install Node.js LTS, restart Windows, and run the setup again.

### `Failed to fetch`

The frontend cannot reach the backend.

1. Close old terminal windows.
2. Run `START_SYSTEM.bat` again.
3. Check `http://localhost:5000/api/health`.
4. Confirm PostgreSQL is running in Windows Services.
5. Confirm ports `5000` and `5173` are not already used by another application.

### `relation old.Files does not exist` or `relation tracking... does not exist`

The database import was not completed. Run `SETUP_FIRST_TIME.bat` again before using the system.

### The health check shows zero files

The CSV import did not complete. Rerun the first-time setup and keep the window open until it reports success.

### Port 5432 connection error

PostgreSQL may be stopped or installed on another port. Open Windows Services and start the PostgreSQL service. When PostgreSQL uses another port, run this in PowerShell from the project folder:

```powershell
powershell -ExecutionPolicy Bypass -File .\database\first_time_setup.ps1 -Port 5433
```

Replace `5433` with your actual PostgreSQL port.

## I. Important database reset warning

`SETUP_FIRST_TIME.bat` reimports the supplied legacy database. Use it for initial setup or recovery before entering live data. Back up the database before rerunning it on a system that already contains new requests, issued file records, users, or manually added files.

## J. Manual commands instead of the BAT files

Open PowerShell in the project folder and run:

```powershell
Set-ExecutionPolicy -Scope Process Bypass
.\database\first_time_setup.ps1
npm run dev:full
```

Then open:

```text
http://localhost:5173
```
