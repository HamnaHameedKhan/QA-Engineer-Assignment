# Runs the test from the command line and builds the HTML report.
# Usage:  .\run.ps1                      (10 users)
#         .\run.ps1 -Threads 1 -Loops 1  (quick check)
param([int]$Threads, [int]$Loops)

Set-Location $PSScriptRoot

if ($env:JMETER_HOME) { $jmeter = Join-Path $env:JMETER_HOME 'bin\jmeter.bat' }
else { $jmeter = (Get-Command jmeter -ErrorAction SilentlyContinue).Source }
if (-not $jmeter -or -not (Test-Path $jmeter)) { throw 'JMeter not found. Set JMETER_HOME to your JMeter folder.' }

$stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
$out = "results\$stamp"
New-Item -ItemType Directory -Force $out | Out-Null

$options = @('-n', '-t', 'test-plan\blazedemo_booking.jmx', '-q', 'config\load.properties',
    '-l', "$out\results.jtl", '-j', "$out\jmeter.log", '-e', '-o', "$out\report")
if ($Threads) { $options += "-Jthreads=$Threads" }
if ($Loops) { $options += "-Jloops=$Loops" }

& $jmeter @options
Write-Host "`nHTML report: $out\report\index.html"
