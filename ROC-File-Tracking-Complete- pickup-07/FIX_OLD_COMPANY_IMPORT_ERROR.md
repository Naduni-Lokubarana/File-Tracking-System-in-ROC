# Fix for `relation old.company_import does not exist`

This error was caused by Windows PowerShell removing the double quotes from mixed-case PostgreSQL staging table names when `psql -c` was used.

The database scripts now use lowercase, unquoted staging table names:

- `old.company_import`
- `old.files_import`
- `old.loan_import`
- `old.mytable_import`
- `old.officer_import`

You do not need to delete the partially created database. Run `SETUP_FIRST_TIME.bat` again after replacing the fixed files.
