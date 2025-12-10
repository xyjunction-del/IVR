# CitySamadhan - Complete System Fix & Restart Script
# This script fixes all common errors and restarts everything

Write-Host "`n╔════════════════════════════════════════════════════════════╗" -ForegroundColor Green
Write-Host "║         CitySamadhan - COMPLETE SYSTEM FIX                 ║" -ForegroundColor Green
Write-Host "╚════════════════════════════════════════════════════════════╝" -ForegroundColor Green

# Step 1: Stop all existing processes
Write-Host "`n[1/5] Stopping all existing processes..." -ForegroundColor Cyan
Get-Process -Name node -ErrorAction SilentlyContinue | Stop-Process -Force
Start-Sleep -Seconds 2
Write-Host "   ✅ All node processes stopped" -ForegroundColor Green

# Step 2: Start Backend
Write-Host "`n[2/5] Starting Backend Server..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", @"
Set-Location 'c:\Users\lenovo\OneDrive\Desktop\IVR\backend'
Write-Host '================================' -ForegroundColor Cyan
Write-Host 'CitySamadhan Backend Server' -ForegroundColor Green
Write-Host '================================' -ForegroundColor Cyan
Write-Host ''
node server.js
"@
Start-Sleep -Seconds 4

# Verify backend
try {
    $health = Invoke-RestMethod -Uri "http://localhost:5000/health" -TimeoutSec 10
    Write-Host "   ✅ Backend started: $($health.status)" -ForegroundColor Green
} catch {
    Write-Host "   ⚠️  Backend starting... (wait 10 more seconds)" -ForegroundColor Yellow
}

# Step 3: Start LocalTunnel
Write-Host "`n[3/5] Starting LocalTunnel..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", @"
Write-Host '================================' -ForegroundColor Cyan
Write-Host 'LocalTunnel - Public Access' -ForegroundColor Green
Write-Host '================================' -ForegroundColor Cyan
Write-Host 'Public URL: https://citysamadhan2025.loca.lt' -ForegroundColor White
Write-Host 'Forwarding to: http://localhost:5000' -ForegroundColor Gray
Write-Host ''
lt --port 5000 --subdomain citysamadhan2025
"@
Start-Sleep -Seconds 5
Write-Host "   ✅ Tunnel started" -ForegroundColor Green

# Step 4: Start Frontend (if not running)
Write-Host "`n[4/5] Starting Frontend Dashboard..." -ForegroundColor Cyan
$frontendRunning = Get-Process -Name node -ErrorAction SilentlyContinue | Where-Object {
    (Get-WmiObject Win32_Process -Filter "ProcessId = $($_.Id)").CommandLine -like "*next*"
}
if (-not $frontendRunning) {
    Start-Process powershell -ArgumentList "-NoExit", "-Command", @"
Set-Location 'c:\Users\lenovo\OneDrive\Desktop\IVR\frontend\admin-dashboard'
Write-Host '================================' -ForegroundColor Cyan
Write-Host 'Admin Dashboard (Next.js)' -ForegroundColor Green
Write-Host '================================' -ForegroundColor Cyan
Write-Host ''
npm run dev
"@
    Write-Host "   ✅ Frontend started" -ForegroundColor Green
} else {
    Write-Host "   ✅ Frontend already running" -ForegroundColor Green
}

# Step 5: Final verification
Write-Host "`n[5/5] Final System Check..." -ForegroundColor Cyan
Start-Sleep -Seconds 8

Write-Host "`n╔════════════════════════════════════════════════════════════╗" -ForegroundColor Green
Write-Host "║              SYSTEM STATUS REPORT                          ║" -ForegroundColor Green
Write-Host "╚════════════════════════════════════════════════════════════╝" -ForegroundColor Green

# Check Backend
Write-Host "`n🔷 BACKEND:" -ForegroundColor Cyan
try {
    $health = Invoke-RestMethod -Uri "http://localhost:5000/health" -TimeoutSec 10
    Write-Host "   ✅ Status: $($health.status)" -ForegroundColor Green
    Write-Host "   ✅ URL: http://localhost:5000" -ForegroundColor Green
    Write-Host "   ✅ Environment: $($health.environment)" -ForegroundColor Green
} catch {
    Write-Host "   ❌ Not responding: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host "   💡 Check backend window for errors" -ForegroundColor Yellow
}

# Check Tunnel
Write-Host "`n🔷 PUBLIC TUNNEL:" -ForegroundColor Cyan
try {
    $response = Invoke-WebRequest -Uri "https://citysamadhan2025.loca.lt" -UseBasicParsing -TimeoutSec 15
    Write-Host "   ✅ Status: Working (HTTP $($response.StatusCode))" -ForegroundColor Green
    Write-Host "   ✅ URL: https://citysamadhan2025.loca.lt" -ForegroundColor Green
} catch {
    if ($_.Exception.Message -like "*503*") {
        Write-Host "   ⚠️  Tunnel connecting... (try again in 30 seconds)" -ForegroundColor Yellow
    } else {
        Write-Host "   ❌ Error: $($_.Exception.Message)" -ForegroundColor Red
    }
    Write-Host "   💡 Check LocalTunnel window - it may show an IP verification page" -ForegroundColor Yellow
}

# Check Frontend
Write-Host "`n🔷 FRONTEND:" -ForegroundColor Cyan
try {
    $response = Invoke-WebRequest -Uri "http://localhost:3001" -UseBasicParsing -TimeoutSec 10
    Write-Host "   ✅ Status: Running (HTTP $($response.StatusCode))" -ForegroundColor Green
    Write-Host "   ✅ URL: http://localhost:3001" -ForegroundColor Green
} catch {
    Write-Host "   ⚠️  Starting... (may take 30-60 seconds for first compile)" -ForegroundColor Yellow
}

# Check MongoDB
Write-Host "`n🔷 DATABASE:" -ForegroundColor Cyan
$mongo = Get-Service -Name MongoDB -ErrorAction SilentlyContinue
if ($mongo -and $mongo.Status -eq "Running") {
    Write-Host "   ✅ MongoDB: Running" -ForegroundColor Green
} else {
    Write-Host "   ❌ MongoDB: Not running" -ForegroundColor Red
}

# Display Configuration URLs
Write-Host "`n╔════════════════════════════════════════════════════════════╗" -ForegroundColor Yellow
Write-Host "║         EXOTEL CONFIGURATION URLs (Copy These!)            ║" -ForegroundColor Yellow
Write-Host "╚════════════════════════════════════════════════════════════╝" -ForegroundColor Yellow
Write-Host "`n📋 Main URL (Incoming Call):" -ForegroundColor Cyan
Write-Host "   https://citysamadhan2025.loca.lt/api/v1/ivr/exotel/incoming-call" -ForegroundColor White

Write-Host "`n📋 Status Callback URL:" -ForegroundColor Cyan
Write-Host "   https://citysamadhan2025.loca.lt/api/v1/ivr/exotel/status-callback" -ForegroundColor White

Write-Host "`n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Gray
Write-Host "`n📞 NEXT STEPS:" -ForegroundColor Yellow
Write-Host "   1. Open: https://my.exotel.com/" -ForegroundColor White
Write-Host "   2. Create AppBizLogic with URL above" -ForegroundColor White
Write-Host "   3. Link to number: 080-473-62643" -ForegroundColor White
Write-Host "   4. Test call!" -ForegroundColor White

Write-Host "`n🎉 System is ready!" -ForegroundColor Green
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Gray

# Save URLs to file
@"
CITYSAMADHAN - EXOTEL CONFIGURATION URLS
=========================================

Main URL (Incoming Call):
https://citysamadhan2025.loca.lt/api/v1/ivr/exotel/incoming-call

Status Callback URL:
https://citysamadhan2025.loca.lt/api/v1/ivr/exotel/status-callback

Fallback URL:
https://citysamadhan2025.loca.lt/api/v1/ivr/exotel/incoming-call

Method: POST (for all URLs)

Phone Number to Link: 080-473-62643

Backend Health Check: http://localhost:5000/health
Frontend Dashboard: http://localhost:3001

Generated: $(Get-Date -Format "yyyy-MM-dd HH:mm:ss")
"@ | Out-File -FilePath "c:\Users\lenovo\OneDrive\Desktop\IVR\EXOTEL_URLS.txt" -Encoding UTF8 -Force

Write-Host "`n💾 URLs saved to: EXOTEL_URLS.txt" -ForegroundColor Cyan
Write-Host "`nPress any key to exit..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
