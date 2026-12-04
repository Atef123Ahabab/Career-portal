#!/usr/bin/env bash
set -u
cd ~/Desktop/Career-portal--main

echo "=== STEP 1: kill stray processes ==="
lsof -ti :5173 -ti :5174 -ti :5175 -ti :5176 -ti :5177 -ti :5178 -ti :1008 2>/dev/null | xargs kill -9 2>/dev/null
pkill -f "node.*server.js" 2>/dev/null
pkill -f "vite" 2>/dev/null
sleep 2

echo "=== STEP 2: start backend detached (macOS-safe) ==="
( cd backend && nohup npm start < /dev/null > /tmp/backend.log 2>&1 & echo $! > /tmp/backend.pid )
sleep 3

echo "=== STEP 3: start frontend detached (macOS-safe) ==="
( cd frontend && nohup npm run dev < /dev/null > /tmp/frontend.log 2>&1 & echo $! > /tmp/frontend.pid )
sleep 5

echo "=== STEP 4: verify ==="
BE=$(curl -s --max-time 3 -o /dev/null -w "%{http_code}" http://localhost:1008/api/health)
FE=$(curl -s --max-time 3 -o /dev/null -w "%{http_code}" http://localhost:5173)
echo "Backend  :1008 -> $BE"
echo "Frontend :5173 -> $FE"
echo "--- frontend log tail ---"
tail -15 /tmp/frontend.log
echo "--- ports listening ---"
lsof -i :5173 -i :1008 2>/dev/null | grep LISTEN || echo "(none)"

echo "=== STEP 5: commit + push (only if healthy) ==="
if [ "$BE" = "200" ] && [ "$FE" = "200" ]; then
  git add -A
  git diff --cached --quiet || git commit -m "fix: stabilize dev startup + finalize UI"
  git push origin main
  echo "Pushed."
else
  echo "SERVICES NOT HEALTHY - not pushing."
fi
