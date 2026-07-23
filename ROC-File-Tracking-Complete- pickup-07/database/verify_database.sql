SELECT current_database() AS database_name;

SELECT
  (SELECT count(*) FROM old."Company") AS companies,
  (SELECT count(*) FROM old."Files") AS files,
  (SELECT count(*) FROM old."Loan") AS loans,
  (SELECT count(*) FROM old."Officer") AS officers,
  (SELECT count(*) FROM old."Officer_File") AS officer_file_ranges,
  (SELECT count(*) FROM old."Users") AS login_users;

SELECT count(*) AS active_legacy_loans
FROM old."Loan"
WHERE "Date_Returned" IS NULL;

SELECT "File_No", "Com_No", "RackShelf_No", "Status"
FROM old."Files"
WHERE "File_No" IS NOT NULL
ORDER BY "File_No"
LIMIT 10;
