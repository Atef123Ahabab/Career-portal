#!/usr/bin/env bash
set -u
cd ~/Desktop/Career-portal--main

echo "════════════════════════════════════════════"
echo " 1. File existence"
echo "════════════════════════════════════════════"
for f in \
  frontend/src/components/AdminDashboard.jsx \
  frontend/src/components/FraudPage.jsx \
  frontend/src/components/JobBoard.jsx \
  frontend/src/components/RecruiterDashboard.jsx \
  frontend/src/components/CreateJob.jsx \
  frontend/src/components/ApplyForm.jsx \
  frontend/src/components/ResumePage.jsx \
  frontend/src/components/SkillRecommendationPage.jsx \
  frontend/src/components/MyApplicationsPage.jsx \
  frontend/src/components/SubscriptionPage.jsx \
  frontend/src/components/ProfilePage.jsx \
  frontend/src/AuditLogs.jsx \
  frontend/src/FraudPage.jsx ; do
  if [ -f "$f" ]; then printf "✅ %-55s\n" "$f"; else printf "❌ %-55s MISSING\n" "$f"; fi
done

echo ""
echo "════════════════════════════════════════════"
echo " 2. Which components actually call the API?"
echo "════════════════════════════════════════════"
for f in frontend/src/components/*.jsx frontend/src/AuditLogs.jsx frontend/src/FraudPage.jsx; do
  [ -f "$f" ] || continue
  if grep -qE 'fetch\(|axios\.' "$f"; then
    echo "=== $f ==="
    grep -nE 'fetch\(|axios\.(get|post|put|delete)' "$f" | head -8
    echo ""
  fi
done

echo "════════════════════════════════════════════"
echo " 3. How App.jsx mounts FraudPage / AuditLogs / AdminDashboard"
echo "════════════════════════════════════════════"
grep -nE '<FraudPage|<AuditLogs|<AdminDashboard' frontend/src/App.jsx

echo ""
echo "════════════════════════════════════════════"
echo " 4. FraudPage prop contract (top 15 lines)"
echo "════════════════════════════════════════════"
head -15 frontend/src/components/FraudPage.jsx

echo ""
echo "════════════════════════════════════════════"
echo " 5. AuditLogs content (whole file, 46 lines)"
echo "════════════════════════════════════════════"
cat frontend/src/AuditLogs.jsx

echo ""
echo "════════════════════════════════════════════"
echo " 6. Live backend response shapes (real data)"
echo "════════════════════════════════════════════"
echo "--- /api/admin/flags ---"
curl -s --max-time 3 http://localhost:1008/api/admin/flags | head -c 500; echo
echo "--- /api/audit-logs ---"
curl -s --max-time 3 http://localhost:1008/api/audit-logs | head -c 500; echo
echo "--- /api/jobs ---"
curl -s --max-time 3 http://localhost:1008/api/jobs | head -c 500; echo

echo ""
echo "════════════════════════════════════════════"
echo " 7. Try a WRITE to /api/admin/flags (flag a dummy user)"
echo "════════════════════════════════════════════"
curl -s --max-time 3 -X PUT \
  -H "Content-Type: application/json" \
  -d '{"adminId":"test","riskLevel":"low","reason":"verify-script"}' \
  http://localhost:1008/api/admin/users/DUMMY_USER_ID/flag | head -c 400; echo
