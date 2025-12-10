# Download and setup ngrok
$ngrokPath = "$env:USERPROFILE\ngrok"
$ngrokZip = "$env:TEMP\ngrok.zip"
$ngrokExe = "$ngrokPath\ngrok.exe"

# Create directory if not exists
if (!(Test-Path $ngrokPath)) {
    New-Item -ItemType Directory -Path $ngrokPath -Force | Out-Null
}

# Check if already downloaded
if (Test-Path $ngrokExe) {
    Write-Host "✅ Ngrok already exists at: $ngrokExe" -ForegroundColor Green
} else {
    Write-Host "📥 Downloading ngrok..." -ForegroundColor Cyan
    
    # Download ngrok
    $url = "https://bin.equinox.io/c/bNyj1mQVY4c/ngrok-v3-stable-windows-amd64.zip"
    Invoke-WebRequest -Uri $url -OutFile $ngrokZip
    
    Write-Host "📦 Extracting ngrok..." -ForegroundColor Cyan
    Expand-Archive -Path $ngrokZip -DestinationPath $ngrokPath -Force
    
    Remove-Item $ngrokZip -Force
    Write-Host "✅ Ngrok installed at: $ngrokExe" -ForegroundColor Green
}

# Add to PATH for current session
$env:Path += ";$ngrokPath"

# Verify installation
& $ngrokExe version

Write-Host "`n🚀 Starting ngrok on port 5000..." -ForegroundColor Cyan
Start-Process -FilePath $ngrokExe -ArgumentList "http", "5000", "--log=stdout" -NoNewWindow -PassThru

Start-Sleep -Seconds 3

Write-Host "`n✅ Ngrok started! Check http://localhost:4040 for public URL" -ForegroundColor Green
