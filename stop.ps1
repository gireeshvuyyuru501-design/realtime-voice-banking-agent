Get-CimInstance Win32_Process | Where-Object { $_.CommandLine -match 'uvicorn|vite' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force }
