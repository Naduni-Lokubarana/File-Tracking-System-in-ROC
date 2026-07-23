# ROC File Tracking System — Complete Database Edition

A React, Express, and PostgreSQL file-tracking system connected to the complete supplied ROC legacy database.

## Fast start on Windows

1. Install PostgreSQL and Node.js LTS.
2. Extract this project.
3. Run `SETUP_FIRST_TIME.bat`.
4. Run `START_SYSTEM.bat`.
5. Open `http://localhost:5173`.

Read [RUN_SYSTEM_STEP_BY_STEP.md](RUN_SYSTEM_STEP_BY_STEP.md) for the full setup guide, pgAdmin verification queries, and error fixes.

## Included database records

- 166,035 companies
- 178,166 files
- 1,020,864 file movement records
- 245 officers
- 101 officer file-range assignments
- 10,734 legacy mapping records

See `database/DATA_VALIDATION.txt` for validation details.

## Technology

- React 19 + Vite
- Express
- PostgreSQL
- JWT role-based API authentication
- bcrypt hashing for newly created users

## Development commands

```bash
npm install
npm run dev:full
```

Frontend: `http://localhost:5173`

Backend health: `http://localhost:5000/api/health`


## Pickup person report

Management users now have a **Pickup Person Report** tab. It groups issued requests by pickup-person NIC/ID and shows:

- total files picked up by each person;
- how many files were returned;
- how many files are still remaining with that person;
- full file-level details, issued dates, returned dates, and status;
- search and a **Download CSV report** button.

The report uses the pickup-person information already saved before a file is issued. No additional manual database migration is required because the required columns are created automatically by the backend.
