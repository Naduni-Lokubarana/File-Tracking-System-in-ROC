EXEC sp_attach_db @dbname = N'testROC', 
    @filename1 = N'C:\ROC_New_DB\testROC_Data.MDF', 
    @filename2 = N'C:\ROC_New_DB\testROC_Log.LDF';

USE testROC;
GO
SELECT * FROM dbo.Company;
SELECT * FROM dbo.Users;
SELECT * FROM dbo.Loan;
SELECT * FROM dbo.COM_NAME;
SELECT * FROM dbo.Officer;
SELECT * FROM dbo.Officer_File;
SELECT * FROM dbo.Files;
SELECT * FROM dbo.Barcode_Print;
SELECT * FROM dbo.myTable;
SELECT * FROM dbo.TempCom;

USE testROC;
GO
SELECT 
    TABLE_CATALOG AS [Database Name],
    TABLE_NAME    AS [Table Name],
    COLUMN_NAME   AS [Column Name],
    DATA_TYPE     AS [Data Type],
    CHARACTER_MAXIMUM_LENGTH AS [Max Length (If Text)]
FROM 
    INFORMATION_SCHEMA.COLUMNS
WHERE 
    TABLE_SCHEMA = 'dbo'
ORDER BY 
    TABLE_NAME, 
    ORDINAL_POSITION;
GO

SELECT COUNT(*) AS Empty_File_No_Count
FROM dbo.Loan
WHERE File_No IS NULL
   OR LTRIM(RTRIM(File_No)) = ''
   OR UPPER(LTRIM(RTRIM(File_No))) = 'NULL';

SELECT *
FROM dbo.Loan
WHERE File_No IS NULL
   OR LTRIM(RTRIM(File_No)) = ''
   OR UPPER(LTRIM(RTRIM(File_No))) = 'NULL';

   USE testROC;
GO
SELECT 
    t.NAME AS TableName,
    s.Name AS SchemaName,
    p.rows AS [RowCount] -- Wrapped in brackets to prevent the syntax error
FROM 
    sys.tables t
INNER JOIN      
    sys.indexes i ON t.OBJECT_ID = i.object_id
INNER JOIN 
    sys.partitions p ON i.object_id = p.object_id AND i.index_id = p.index_id
INNER JOIN 
    sys.schemas s ON t.schema_id = s.schema_id
WHERE 
    t.is_ms_shipped = 0 AND i.index_id IN (0,1)
ORDER BY 
    p.rows DESC;
GO

//imp
SELECT * FROM dbo.Loan;
SELECT * FROM dbo.Files;
SELECT * FROM dbo.Company;
SELECT * FROM dbo.myTable;
SELECT * FROM dbo.Users;
SELECT * FROM dbo.Officer_File;
SELECT * FROM dbo.Officer;


//no imp
SELECT * FROM dbo.COM_NAME;
SELECT * FROM dbo.Barcode_Print;
SELECT * FROM dbo.TempCom;

-- View first 5 rows from Officer table
SELECT TOP 5 * FROM dbo.Loan;




