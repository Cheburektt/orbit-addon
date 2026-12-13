param(
    [switch]$SkipCargoBuild,
    [string]$ThemesDir = "",
    [string]$IconPath = "",
    [string]$OutDir = ""
)

$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem

$repoRoot = Split-Path -Parent $PSScriptRoot
if ([string]::IsNullOrWhiteSpace($OutDir)) {
    $OutDir = Join-Path $repoRoot "release-out"
}
New-Item -ItemType Directory -Force -Path $OutDir | Out-Null

if (-not $SkipCargoBuild) {
    Push-Location $repoRoot
    try {
        Write-Host "[1/4] Building orbit-addon (release)..."
        cargo build --release
        if ($LASTEXITCODE -ne 0) { throw "cargo build failed with $LASTEXITCODE" }
    } finally {
        Pop-Location
    }
}

$sidecarExe = Join-Path $repoRoot "target\release\orbit-addon.exe"
$bundleDir = Join-Path $repoRoot "bundle"
if (-not (Test-Path $sidecarExe)) { throw "Missing $sidecarExe" }
foreach ($req in @("addon.json", "bridge.js", "qusaCustomUI.js", "qusaMusicApp.js", "qusaElectronBridge.js", "qusaElectronPreload.js")) {
    if (-not (Test-Path (Join-Path $bundleDir $req))) {
        throw "Missing bundle/$req"
    }
}

$buildDir = Join-Path $repoRoot "installer_build"
$zipPath = Join-Path $buildDir "electron_payload.zip"
if (Test-Path $zipPath) { Remove-Item $zipPath -Force }

Write-Host "[2/4] Packing Electron SFX payload (ZERO Google proprietary files)..."
$zip = [System.IO.Compression.ZipFile]::Open($zipPath, [System.IO.Compression.ZipArchiveMode]::Create)
try {
    [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, $sidecarExe, "addon/orbit-addon.exe", [System.IO.Compression.CompressionLevel]::Optimal) | Out-Null
    foreach ($name in @("addon.json", "bridge.js", "qusaCustomUI.js", "qusaMusicApp.js")) {
        [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, (Join-Path $bundleDir $name), "addon/$name", [System.IO.Compression.CompressionLevel]::Optimal) | Out-Null
    }
    [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, (Join-Path $bundleDir "qusaElectronBridge.js"), "electron/qusaElectronBridge.js", [System.IO.Compression.CompressionLevel]::Optimal) | Out-Null
    [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, (Join-Path $bundleDir "qusaElectronPreload.js"), "electron/qusaElectronPreload.js", [System.IO.Compression.CompressionLevel]::Optimal) | Out-Null

    if (-not [string]::IsNullOrWhiteSpace($ThemesDir) -and (Test-Path $ThemesDir)) {
        $allowedExt = @('.jpg', '.jpeg', '.png', '.gif', '.webp', '.mp4', '.webm')
        foreach ($tf in Get-ChildItem $ThemesDir -File) {
            if ($allowedExt -contains $tf.Extension.ToLowerInvariant()) {
                [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, $tf.FullName, "themes/$($tf.Name)", [System.IO.Compression.CompressionLevel]::Optimal) | Out-Null
            }
        }
    }
} finally {
    $zip.Dispose()
}

$zCheck = [System.IO.Compression.ZipFile]::OpenRead($zipPath)
try { $entryCount = $zCheck.Entries.Count } finally { $zCheck.Dispose() }

$sidecarBytes = (Get-Item $sidecarExe).Length
$sidecarSha = (Get-FileHash $sidecarExe -Algorithm SHA256).Hash.ToLowerInvariant()

$gen = [System.IO.File]::ReadAllText((Join-Path $buildDir "ElectronSetup.cs"), [System.Text.Encoding]::UTF8)
$gen = $gen.Replace("__EXPECTED_SIDECAR_BYTES__", "$sidecarBytes")
$gen = $gen.Replace("__EXPECTED_SIDECAR_SHA256__", $sidecarSha)
$gen = $gen.Replace("__EXPECTED_ENTRIES__", "$entryCount")

$genPath = Join-Path $buildDir "ElectronSetup.gen.cs"
[System.IO.File]::WriteAllText($genPath, $gen, [System.Text.Encoding]::UTF8)

Write-Host "[3/4] Compiling ElectronStub.exe via csc.exe..."
$csc = "C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe"
if (-not (Test-Path $csc)) { throw "Missing .NET Framework 4.x csc.exe at $csc" }
$stubExe = Join-Path $buildDir "ElectronStub.exe"
$cscArgs = @("/nologo", "/target:winexe", "/optimize+", "/out:$stubExe", "/r:System.Windows.Forms.dll", "/r:System.Drawing.dll", "/r:System.IO.Compression.dll", "/r:System.IO.Compression.FileSystem.dll", "/r:System.Web.Extensions.dll")
if (-not [string]::IsNullOrWhiteSpace($IconPath) -and (Test-Path $IconPath)) {
    $cscArgs += "/win32icon:$IconPath"
}
$cscArgs += $genPath
& $csc @cscArgs
if ($LASTEXITCODE -ne 0) { throw "csc failed with $LASTEXITCODE" }

$outExe = Join-Path $OutDir "Orbit_Addon_Electron_Setup.exe"
$stubBytes = [System.IO.File]::ReadAllBytes($stubExe)
$zipLen = (Get-Item $zipPath).Length
$offset = [int64]$stubBytes.Length
$magic = [System.Text.Encoding]::ASCII.GetBytes("ORBITELEC001")

$fsOut = [System.IO.File]::Create($outExe)
try {
    $fsOut.Write($stubBytes, 0, $stubBytes.Length)
    $fsZip = [System.IO.File]::OpenRead($zipPath)
    try { $fsZip.CopyTo($fsOut) } finally { $fsZip.Dispose() }
    $fsOut.Write([BitConverter]::GetBytes($offset), 0, 8)
    $fsOut.Write([BitConverter]::GetBytes([int64]$zipLen), 0, 8)
    $fsOut.Write($magic, 0, $magic.Length)
} finally {
    $fsOut.Dispose()
}

Write-Host "[4/4] Running --self-test on $outExe..."
$psi = New-Object System.Diagnostics.ProcessStartInfo
$psi.FileName = $outExe
$psi.Arguments = "--self-test"
$psi.UseShellExecute = $false
$psi.RedirectStandardOutput = $true
$psi.RedirectStandardError = $true
$p = [System.Diagnostics.Process]::Start($psi)
$stdout = $p.StandardOutput.ReadToEnd()
$stderr = $p.StandardError.ReadToEnd()
$p.WaitForExit()
if ($stdout) { Write-Host $stdout.Trim() }
if ($stderr) { Write-Host $stderr.Trim() }
if ($p.ExitCode -ne 0) { throw "Installer self-test failed with exit code $($p.ExitCode)" }

Write-Host "DONE: $outExe ($([math]::Round((Get-Item $outExe).Length / 1MB, 2)) MB, entries=$entryCount)"
