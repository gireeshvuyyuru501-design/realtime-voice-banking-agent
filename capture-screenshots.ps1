if (-not (Test-Path .venv\Scripts\python.exe)) { python -m playwright install chromium }
npx playwright screenshot --viewport-size='1920,1080' --wait-for-timeout=3000 http://127.0.0.1:5110 docs/screenshots/01-dashboard.png
