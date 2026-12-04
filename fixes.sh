#!/usr/bin/env bash
set -u
cd ~/Desktop/Career-portal--main

echo "STEP 1 — diagnose"
grep -rn "applicants\|remove\|jobs/user\|jobs/employer" backend/routes/ || echo "(no matches)"
grep -n "Authorization\|Bearer" frontend/src/components/SkillRecommendationPage.jsx || echo "(no auth header)"
grep -n "res.data" frontend/src/AuditLogs.jsx frontend/src/components/AdminDashboard.jsx

echo "STEP 2 — rewrite FraudPage"
cp frontend/src/FraudPage.jsx frontend/src/FraudPage.jsx.bak 2>/dev/null || true
