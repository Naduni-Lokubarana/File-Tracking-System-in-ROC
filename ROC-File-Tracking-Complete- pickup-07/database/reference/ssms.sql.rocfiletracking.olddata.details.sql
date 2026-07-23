/* ============================================================
   SQL SERVER / SSMS DATABASE STRUCTURE CHECKING SCRIPT
   Use this inside SSMS.
   This shows schemas, tables, columns, data types, nullability,
   row counts, and sample data.
   ============================================================ */


-- ============================================================
-- 1. Show current database name
-- ============================================================

SELECT DB_NAME() AS Current_Database;


/* ============================================================
   2. Show all schemas in the current SQL Server database
   Example schemas: dbo, sys, etc.
   ============================================================ */

SELECT 
    name AS Schema_Name
FROM sys.schemas
ORDER BY name;


/* ============================================================
   3. Show all user tables with schema names
   Example: dbo.Loan
   ============================================================ */

SELECT 
    s.name AS Schema_Name,
    t.name AS Table_Name
FROM sys.tables t
JOIN sys.schemas s 
    ON t.schema_id = s.schema_id
ORDER BY 
    s.name, 
    t.name;


/* ============================================================
   4. Show all columns, data types, sizes, and nullable status
   This is the main query to see table structure.
   ============================================================ */

SELECT 
    TABLE_SCHEMA AS Schema_Name,
    TABLE_NAME AS Table_Name,
    COLUMN_NAME AS Column_Name,
    ORDINAL_POSITION AS Column_Order,
    DATA_TYPE AS Data_Type,
    CHARACTER_MAXIMUM_LENGTH AS Max_Length,
    NUMERIC_PRECISION AS Numeric_Precision,
    NUMERIC_SCALE AS Numeric_Scale,
    IS_NULLABLE AS Nullable
FROM INFORMATION_SCHEMA.COLUMNS
ORDER BY 
    TABLE_SCHEMA, 
    TABLE_NAME, 
    ORDINAL_POSITION;


/* ============================================================
   5. Show columns only for dbo.Loan table
   Use this to check your Loan table structure.
   ============================================================ */

SELECT 
    COLUMN_NAME AS Column_Name,
    DATA_TYPE AS Data_Type,
    CHARACTER_MAXIMUM_LENGTH AS Max_Length,
    NUMERIC_PRECISION AS Numeric_Precision,
    NUMERIC_SCALE AS Numeric_Scale,
    IS_NULLABLE AS Nullable
FROM INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_SCHEMA = 'dbo'
  AND TABLE_NAME = 'Loan'
ORDER BY ORDINAL_POSITION;


/* ============================================================
   6. Show approximate/existing row counts for all tables
   Good for checking large tables like dbo.Loan.
   ============================================================ */

SELECT 
    s.name AS Schema_Name,
    t.name AS Table_Name,
    SUM(p.rows) AS Row_Count
FROM sys.tables t
JOIN sys.schemas s 
    ON t.schema_id = s.schema_id
JOIN sys.partitions p 
    ON t.object_id = p.object_id
WHERE p.index_id IN (0, 1)
GROUP BY 
    s.name, 
    t.name
ORDER BY 
    s.name, 
    t.name;


/* ============================================================
   7. Exact row count for dbo.Loan
   This may take time if the table has many rows.
   ============================================================ */

SELECT COUNT(*) AS Loan_Row_Count
FROM dbo.Loan;


/* ============================================================
   8. Preview first 20 rows from dbo.Loan
   ============================================================ */

SELECT TOP 20 *
FROM dbo.Loan;


/* ============================================================
   9. Count empty or NULL File_No values in dbo.Loan
   This checks real NULL, empty string, spaces, and text 'NULL'.
   ============================================================ */

SELECT COUNT(*) AS Empty_File_No_Count
FROM dbo.Loan
WHERE File_No IS NULL
   OR LTRIM(RTRIM(File_No)) = ''
   OR UPPER(LTRIM(RTRIM(File_No))) = 'NULL';


/* ============================================================
   10. Show example rows where File_No is empty or NULL
   ============================================================ */

SELECT TOP 20 *
FROM dbo.Loan
WHERE File_No IS NULL
   OR LTRIM(RTRIM(File_No)) = ''
   OR UPPER(LTRIM(RTRIM(File_No))) = 'NULL';