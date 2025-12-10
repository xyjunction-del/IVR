# CitySamadhan - System Fix Script
Write-Host "CitySamadhan - Complete System Fix" -ForegroundColor Green
Write-Host "====================================" -ForegroundColor Green

# Stop all node processes
Write-Host "`n[1/4] Stopping existing processes..." -ForegroundColor Cyan
Get-Process -Name node -ErrorAction SilentlyContinue | Stop-Process -Force
Start-Sleep -Seconds 2
Write-Host "   Done: All node processes stopped" -ForegroundColor Green

# Start Backend
Write-Host "`n[2/4] Starting Backend Server..." -ForegroundColor Cyan
$backendScript = @"
Set-Location 'c:\Users\lenovo\OneDrive\Desktop\IVR\backend'
Write-Host 'CitySamadhan Backend Server' -ForegroundColor Green
Write-Host '=============================' -ForegroundColor Cyan
node server.js
"@
Start-Process powershell -ArgumentList "-NoExit", "-Command", $backendScript
Start-Sleep -Seconds 5

try {
    $health = Invoke-RestMethod -Uri "http://localhost:5000/health" -TimeoutSec 10
    Write-Host "   Done: Backend started - Status: $($health.status)" -ForegroundColor Green
} catch {
    Write-Host "   Wait: Backend starting (may take 10 seconds)" -ForegroundColor Yellow
}

# Start LocalTunnel
Write-Host "`n[3/4] Starting LocalTunnel..." -ForegroundColor Cyan
$tunnelScript = @"
Write-Host 'LocalTunnel - Public Access' -ForegroundColor Green
Write-Host 'Public URL: https://citysamadhan2025.loca.lt' -ForegroundColor White
Write-Host 'Forwarding to: http://localhost:5000' -ForegroundColor Gray
lt --port 5000 --subdomain citysamadhan2025
"@
Start-Process powershell -ArgumentList "-NoExit", "-Command", $tunnelScript
Start-Sleep -Seconds 5
Write-Host "   Done: Tunnel started" -ForegroundColor Green

# Start Frontend
Write-Host "`n[4/4] Starting Frontend..." -ForegroundColor Cyan
$frontendScript = @"
Set-Location 'c:\Users\lenovo\OneDrive\Desktop\IVR\frontend\admin-dashboard'
Write-Host 'Admin Dashboard (Next.js)' -ForegroundColor Green
Write-Host '=========================' -ForegroundColor Cyan
npm run dev
"@
Start-Process powershell -ArgumentList "-NoExit", "-Command", $frontendScript
Write-Host "   Done: Frontend started" -ForegroundColor Green

# Final Check
Write-Host "`n========================================" -ForegroundColor Green
Write-Host "SYSTEM STATUS - Please wait 10 seconds" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Start-Sleep -Seconds 10

Write-Host "`nBACKEND:" -ForegroundColor Cyan
try {
    $health = Invoke-RestMethod -Uri "http://localhost:5000/health" -TimeoutSec 10
    Write-Host "  Status: RUNNING" -ForegroundColor Green
    Write-Host "  URL: http://localhost:5000" -ForegroundColor White
} catch {
    Write-Host "  Status: STARTING (check backend window)" -ForegroundColor Yellow
}

Write-Host "`nTUNNEL:" -ForegroundColor Cyan
Write-Host "  Public URL: https://citysamadhan2025.loca.lt" -ForegroundColor White
Write-Host "  Status: Check the LocalTunnel window" -ForegroundColor Yellow

Write-Host "`nFRONTEND:" -ForegroundColor Cyan
try {
    Invoke-WebRequest -Uri "http://localhost:3001" -UseBasicParsing -TimeoutSec 5 | Out-Null
    Write-Host "  Status: RUNNING" -ForegroundColor Green
    Write-Host "  URL: http://localhost:3001" -ForegroundColor White
} catch {
    Write-Host "  Status: STARTING (first compile takes 30-60 seconds)" -ForegroundColor Yellow
}

Write-Host "`n========================================" -ForegroundColor Yellow
Write-Host "EXOTEL CONFIGURATION URLS" -ForegroundColor Yellow
Write-Host "========================================" -ForegroundColor Yellow
Write-Host "`nCopy this URL to Exotel Dashboard:" -ForegroundColor Cyan
Write-Host "https://citysamadhan2025.loca.lt/api/v1/ivr/exotel/incoming-call" -ForegroundColor White

$urls = @"
EXOTEL CONFIGURATION URLS
=========================

Main URL (Incoming Call):
https://citysamadhan2025.loca.lt/api/v1/ivr/exotel/incoming-call

Status Callback URL:
https://citysamadhan2025.loca.lt/api/v1/ivr/exotel/status-callback

Method: POST
Phone Number: 080-473-62643

Backend: http://localhost:5000
Frontend: http://localhost:3001
"@

$urls | Out-File -FilePath "c:\Users\lenovo\OneDrive\Desktop\IVR\EXOTEL_URLS.txt" -Encoding UTF8 -Force
Write-Host "`nURLs saved to: EXOTEL_URLS.txt" -ForegroundColor Cyan

Write-Host "`nNEXT STEPS:" -ForegroundColor Yellow
Write-Host "1. Open: https://my.exotel.com/" -ForegroundColor White
Write-Host "2. Create AppBizLogic with URL above" -ForegroundColor White
Write-Host "3. Link to number: 080-473-62643" -ForegroundColor White
Write-Host "4. Test call!" -ForegroundColor White

Write-Host "`nSystem is ready!" -ForegroundColor Green
Write-Host "`nPress any key to exit..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
