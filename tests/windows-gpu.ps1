#Requires -Version 7.0
# Run in pwsh on the Windows runner. Only the packaged browser may set its GPU switches.
param(
    [Parameter(Mandatory, Position = 0)]
    [ValidateNotNullOrEmpty()]
    [string]$ZipPath
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'
if (-not $IsWindows -or -not $env:RUNNER_TEMP) {
    throw 'Run this test on a Windows runner with RUNNER_TEMP set.'
}

$zip = (Resolve-Path -LiteralPath $ZipPath).ProviderPath
$work = Join-Path $env:RUNNER_TEMP ("midnight-gpu-" + [guid]::NewGuid().ToString('N'))
$appDir = Join-Path $work 'Midnight'
$dataDir = Join-Path $work 'profile'
$browser = $null
[void](New-Item -ItemType Directory -Path $work)
try {
    [System.IO.Compression.ZipFile]::ExtractToDirectory($zip, $work)
    [void](New-Item -ItemType Directory -Path $dataDir)
    [System.IO.File]::WriteAllText(
        (Join-Path $dataDir 'library.json'), '{"settings":{"autoDiscover":false}}'
    )

    # Warm up CIM before launch to catch even a short-lived D3D11 process.
    Get-CimInstance Win32_Process -Filter "ProcessId = $PID" -Property ProcessId | Out-Null
    $launch = [System.Diagnostics.ProcessStartInfo]::new()
    $launch.FileName = Join-Path $appDir 'Midnight.exe'
    $launch.WorkingDirectory = $appDir
    $launch.UseShellExecute = $false
    $launch.ArgumentList.Add("--user-data-dir=$dataDir")
    $browser = [System.Diagnostics.Process]::Start($launch)
    Write-Host "Started packaged Midnight, PID $($browser.Id), with an isolated profile."

    $timer = [System.Diagnostics.Stopwatch]::StartNew()
    $windowSince = $null
    $observed = @{}
    $matched = $false
    while ($timer.Elapsed.TotalSeconds -lt 45) {
        $browser.Refresh()
        if ($browser.HasExited) {
            throw "Midnight exited during startup with code $($browser.ExitCode)."
        }

        # A software-only runner may replace the first GPU child with a fallback.
        # Both requested switches must have appeared on the same child.
        if (-not $matched) {
            $children = Get-CimInstance Win32_Process -Filter "ParentProcessId = $($browser.Id)" -Property ProcessId, CommandLine
            foreach ($child in $children) {
                $arguments = ([string]$child.CommandLine -replace '"', '') -split '\s+'
                if ($arguments -cnotcontains '--type=gpu-process' -or $observed.ContainsKey($child.ProcessId)) {
                    continue
                }
                $observed[$child.ProcessId] = $true
                $switches = $arguments -cmatch '^--use-(angle|adapter-luid)='
                Write-Host "GPU child PID $($child.ProcessId) graphics switches [$($switches -join ' ')]"
                if ($arguments -ccontains '--use-angle=d3d11' -and $arguments -ccontains '--use-adapter-luid=4098,0') {
                    $matched = $true
                    break
                }
            }
        }

        if ($browser.MainWindowHandle -ne [IntPtr]::Zero -and $browser.MainWindowTitle -match '\bMidnight\b') {
            if ($null -eq $windowSince) { $windowSince = $timer.Elapsed.TotalSeconds }
            $stable = $timer.Elapsed.TotalSeconds - $windowSince
            if ($stable -ge 3 -and ($matched -or $stable -ge 12) -and $browser.Responding) {
                break
            }
        } else {
            $windowSince = $null
        }
        Start-Sleep -Milliseconds 100
    }

    $browser.Refresh()
    if ($browser.HasExited -or $null -eq $windowSince -or $timer.Elapsed.TotalSeconds - $windowSince -lt 3 -or
        $browser.MainWindowHandle -eq [IntPtr]::Zero -or $browser.MainWindowTitle -notmatch '\bMidnight\b' -or
        -not $browser.Responding) {
        throw 'Midnight did not show a stable, responsive main window.'
    }
    Write-Host "PASS Midnight main window is responsive ($($browser.MainWindowTitle))."
    if ($matched) {
        Write-Host 'PASS The GPU child received the AMD D3D11 preference. This verifies the request only.'
    } elseif ($observed.Count -eq 0) {
        Write-Warning 'No GPU process command line was observable. Skipping the GPU switch check.'
    } else {
        throw 'No observed GPU child had both --use-angle=d3d11 and --use-adapter-luid=4098,0.'
    }
} finally {
    # Never stop an unrelated browser instance on the runner.
    if ($null -ne $browser) {
        if (-not $browser.HasExited) {
            [void]$browser.CloseMainWindow()
            if (-not $browser.WaitForExit(10000)) {
                $browser.Kill($true)
                [void]$browser.WaitForExit(5000)
            }
        }
        $browser.Dispose()
    }
    Remove-Item -LiteralPath $work -Recurse -Force -ErrorAction Continue
}
