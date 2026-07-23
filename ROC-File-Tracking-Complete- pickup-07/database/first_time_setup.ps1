param(
  [string]$Database = "filetrackingsystem",
  [string]$User = "postgres",
  [string]$HostName = "localhost",
  [int]$Port = 5432,
  [string]$Password = ""
)

$ErrorActionPreference = "Stop"
$projectRoot = Split-Path $PSScriptRoot -Parent

if (-not $Password) {
  $securePassword = Read-Host "Enter the PostgreSQL password for user '$User'" -AsSecureString
  $pointer = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($securePassword)
  try {
    $Password = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($pointer)
  }
  finally {
    [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($pointer)
  }
}

& (Join-Path $PSScriptRoot "setup_database.ps1") `
  -Database $Database `
  -User $User `
  -HostName $HostName `
  -Port $Port `
  -Password $Password

$bytes = New-Object byte[] 48
$rng = [Security.Cryptography.RandomNumberGenerator]::Create()
try { $rng.GetBytes($bytes) } finally { $rng.Dispose() }
$jwtSecret = [Convert]::ToBase64String($bytes)
$escapedPassword = $Password.Replace('\', '\\').Replace('"', '\"')
$envFile = Join-Path $projectRoot "server\.env"

$envContent = @"
PG_HOST=$HostName
PG_PORT=$Port
PG_DATABASE=$Database
PG_USER=$User
PG_PASSWORD="$escapedPassword"
PG_POOL_MAX=10
PORT=5000
CORS_ORIGIN=http://localhost:5173
JWT_SECRET=$jwtSecret
"@
[System.IO.File]::WriteAllText($envFile, $envContent, (New-Object System.Text.UTF8Encoding($false)))

Write-Host "Preparing the public npm registry..." -ForegroundColor Cyan
$publicRegistry = "https://registry.npmjs.org/"
$lockFile = Join-Path $projectRoot "package-lock.json"
if (Test-Path $lockFile) {
  $lockText = [System.IO.File]::ReadAllText($lockFile)
  $internalRegistry = "https://packages.applied-caas-gateway1.internal.api.openai.org/artifactory/api/npm/npm-public/"
  if ($lockText.Contains($internalRegistry)) {
    $lockText = $lockText.Replace($internalRegistry, $publicRegistry)
    [System.IO.File]::WriteAllText($lockFile, $lockText, (New-Object System.Text.UTF8Encoding($false)))
  }
}

$npmrcFile = Join-Path $projectRoot ".npmrc"
$npmrcContent = @"
registry=$publicRegistry
fetch-retries=5
fetch-retry-mintimeout=20000
fetch-retry-maxtimeout=120000
"@
[System.IO.File]::WriteAllText($npmrcFile, $npmrcContent, (New-Object System.Text.UTF8Encoding($false)))

Write-Host "Installing Node.js packages..." -ForegroundColor Cyan
Push-Location $projectRoot
try {
  npm install --registry=$publicRegistry
  if ($LASTEXITCODE -ne 0) { throw "npm install failed." }
}
finally {
  Pop-Location
}

Write-Host "" 
Write-Host "Complete setup finished." -ForegroundColor Green
Write-Host "Run START_SYSTEM.bat, then open http://localhost:5173" -ForegroundColor Green
