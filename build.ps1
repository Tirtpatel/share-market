# build.ps1 - Bundles static front-end assets for AlphaPulse Stock AI Platform
$srcDir = "C:\Users\patel\.gemini\antigravity-ide\scratch\stock-ai-platform\src"
$distDir = "C:\Users\patel\.gemini\antigravity-ide\scratch\stock-ai-platform\dist"

Write-Host "Starting build process for AlphaPulse website..."

try {
    # 1. Clean previous build if it exists
    if (Test-Path $distDir) {
        Remove-Item -Path $distDir -Recurse -Force
        Write-Host "Cleared previous distribution directory."
    }
    
    # 2. Create fresh dist directory
    New-Item -ItemType Directory -Path $distDir | Out-Null
    Write-Host "Created fresh distribution directory: $distDir"

    # 3. Copy all src contents recursively to dist
    Copy-Item -Path "$srcDir\*" -Destination $distDir -Recurse -Force
    Write-Host "Packaged all assets from src/ to dist/."

    Write-Host "Build complete! Production-ready assets compiled successfully in 'dist/' folder."
} catch {
    Write-Error "Build execution failed: $_"
}
