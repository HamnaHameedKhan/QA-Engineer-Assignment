# BlazeDemo performance test (JMeter)

A small load test of the flight booking journey on https://blazedemo.com, a site made for testing practice.

## Requirements
- Java 8 or newer
- Apache JMeter 5.6.3

## Run from the command line
PowerShell, from this folder:
```powershell
$env:JMETER_HOME = "C:\path\to\apache-jmeter-5.6.3"
.\run.ps1
```
Quick one-user check: `.\run.ps1 -Threads 1 -Loops 1`
If PowerShell blocks the script: `powershell -ExecutionPolicy Bypass -File .\run.ps1`

On macOS or Linux (or without the script):
```bash
jmeter -n -t test-plan/blazedemo_booking.jmx -q config/load.properties -l results/results.jtl -e -o results/report
```
The report folder must be empty or not exist. The script creates a new one for every run.

## Structure
```
test-plan/blazedemo_booking.jmx   Test plan
data/flights.csv                  Test data: cities and passengers
config/load.properties            Load profile and limits
run.ps1                           Runs the test and builds the HTML report
results/                          Output of each run (not committed)
```

## What the test does
| Step | Request | Check |
|---|---|---|
| 01 Home page | `GET /` | Welcome text |
| 02 Find flights | `POST /reserve.php` | Route heading matches the chosen cities |
| 03 Choose flight | `POST /purchase.php` | Flight reserved |
| 04 Confirm booking | `POST /confirmation.php` | Purchase thank-you message |

## Design
- **Parameterization:** host, users, ramp-up, loops, think time and time limit come from `load.properties`; override with `-J`.
- **Test data:** each iteration reads the next row of `flights.csv`.
- **Correlation:** step 02 extracts a random flight number, price and airline, which step 03 sends back.
- **Assertions:** page text on every request, plus a response time limit (5 s).
- **Realism:** think time of 1 to 2 s, a cookie manager that clears each iteration, and a transaction controller for the whole journey.
- **No GUI listeners:** results go to a `.jtl` file and the HTML dashboard.
- **Safety:** low load only. Payment card fields are not sent.

## Results (23 December 2026)
10 users, 20 s ramp-up, 2 iterations each: 80 requests in 34 s.

| Request | Samples | Errors | Average (ms) | 90th percentile (ms) | Max (ms) |
|---|---|---|---|---|---|
| 01 Home page | 20 | 0 | 689 | 1000 | 1103 |
| 02 Find flights | 20 | 0 | 399 | 457 | 470 |
| 03 Choose flight | 20 | 0 | 427 | 636 | 711 |
| 04 Confirm booking | 20 | 0 | 401 | 475 | 635 |
| **All requests** | **80** | **0** | **479** | **658** | **1103** |
| Whole booking (without think time) | 20 | 0 | 1916 | 2332 | 2392 |

**Summary:** all requests passed, well within the 5 s limit, at about 2.3 requests per second. The home page was the
slowest step, partly because it includes opening the connection. This is a small run from one machine to check the
framework; it says nothing about how much load the site can take. BlazeDemo is a mock site and does not store bookings.
