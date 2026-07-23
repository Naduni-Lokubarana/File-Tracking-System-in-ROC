param(
  [string]$Database = "filetrackingsystem",
  [string]$User = "postgres",
  [string]$HostName = "localhost",
  [int]$Port = 5432,
  [string]$Password = ""
)

$ErrorActionPreference = "Stop"
$previousPassword = $env:PGPASSWORD

try {
  if ($Password) { $env:PGPASSWORD = $Password }

  $psqlCommand = Get-Command psql -ErrorAction SilentlyContinue
  $psql = if ($psqlCommand) { $psqlCommand.Source } else { $null }

  if (-not $psql) {
    $candidate = Get-ChildItem "C:\Program Files\PostgreSQL\*\bin\psql.exe" -ErrorAction SilentlyContinue |
      Sort-Object FullName -Descending |
      Select-Object -First 1
    if ($candidate) { $psql = $candidate.FullName }
  }

  if (-not $psql) {
    throw "psql.exe was not found. Install PostgreSQL, or add its bin folder to PATH."
  }

  function Invoke-Psql {
    param(
      [string]$DatabaseName,
      [string[]]$Arguments
    )

    & $psql -X -v ON_ERROR_STOP=1 -h $HostName -p $Port -U $User -d $DatabaseName @Arguments
    if ($LASTEXITCODE -ne 0) {
      throw "PostgreSQL command failed for database '$DatabaseName'."
    }
  }

  $safeDatabaseLiteral = $Database.Replace("'", "''")
  $databaseExists = & $psql -X -h $HostName -p $Port -U $User -d postgres -tAc "SELECT 1 FROM pg_database WHERE datname='$safeDatabaseLiteral'"
  if ($LASTEXITCODE -ne 0) { throw "Could not connect to PostgreSQL." }

  if (($databaseExists | Out-String).Trim() -ne "1") {
    $quotedDatabase = '"' + $Database.Replace('"', '""') + '"'
    Write-Host "Creating database $Database..." -ForegroundColor Cyan
    Invoke-Psql -DatabaseName "postgres" -Arguments @("-c", "CREATE DATABASE $quotedDatabase")
  }

  $dataDirectory = Join-Path $PSScriptRoot "data"
  $schemaFile = Join-Path $PSScriptRoot "01_schema.sql"
  $finalizeFile = Join-Path $PSScriptRoot "02_finalize_import.sql"

  foreach ($requiredFile in @(
    $schemaFile,
    $finalizeFile,
    (Join-Path $dataDirectory "Company.csv"),
    (Join-Path $dataDirectory "Files.csv"),
    (Join-Path $dataDirectory "Loan.csv"),
    (Join-Path $dataDirectory "myTable.csv"),
    (Join-Path $dataDirectory "Officer.csv")
  )) {
    if (-not (Test-Path $requiredFile)) { throw "Required file not found: $requiredFile" }
  }

  Write-Host "Creating database schemas and tables..." -ForegroundColor Cyan
  Invoke-Psql -DatabaseName $Database -Arguments @("-f", $schemaFile)

  Invoke-Psql -DatabaseName $Database -Arguments @(
    "-c",
    'TRUNCATE old.company_import, old.files_import, old.loan_import, old.mytable_import, old.officer_import;'
  )

  function Import-Csv {
    param([string]$Table, [string]$FileName)
    $path = (Join-Path $dataDirectory $FileName).Replace('\', '/').Replace("'", "''")
    Write-Host "Importing $FileName..." -ForegroundColor Cyan
    $copyCommand = "\copy $Table FROM '$path' WITH (FORMAT csv, HEADER false, ENCODING 'UTF8')"
    Invoke-Psql -DatabaseName $Database -Arguments @("-c", $copyCommand)
  }

  Import-Csv -Table 'old.company_import' -FileName "Company.csv"
  Import-Csv -Table 'old.files_import' -FileName "Files.csv"
  Import-Csv -Table 'old.loan_import' -FileName "Loan.csv"
  Import-Csv -Table 'old.mytable_import' -FileName "myTable.csv"
  Import-Csv -Table 'old.officer_import' -FileName "Officer.csv"

  Write-Host "Cleaning imported values and building indexes..." -ForegroundColor Cyan
  Invoke-Psql -DatabaseName $Database -Arguments @("-f", $finalizeFile)

  Write-Host "Database setup completed successfully." -ForegroundColor Green
}
finally {
  if ($null -eq $previousPassword) {
    Remove-Item Env:PGPASSWORD -ErrorAction SilentlyContinue
  } else {
    $env:PGPASSWORD = $previousPassword
  }
}
