#!/bin/zsh
# ============================================================
# ULTIMATE CAREER PORTAL VERIFICATION SCRIPT
# ============================================================
ROOT="$HOME/Desktop/Career-portal--main"
PASS=0; FAIL=0; WARN=0

ok()   { echo "   ✅ $1"; ((PASS++)); }
bad()  { echo "   ❌ $1"; ((FAIL++)); }
warn() { echo "   ⚠️  $1"; ((WARN++)); }

echo ""
echo "=============================================================="
echo "🔍 CAREER PORTAL — FULL VERIFICATION"
echo "=============================================================="

# ---------- 1. FILE STRUCTURE ----------
echo ""
echo "📁 1. FILE STRUCTURE"
echo "--------------------------------------------------------------"

FILES=(
  "backend/server.js"
  "backend/models/User.js"
  "backend/models/UserProfile.js"
  "backend/models/Resume.js"
  "backend/models/JobPosting.js"
  "backend/models/JobApplication.js"
  "backend/models/Application.js"
  "backend/models/Bookmark.js"
  "backend/models/AuditLog.js"
  "backend/controllers/authController.js"
  "backend/controllers/resumeController.js"
  "backend/controllers/jobPostingController.js"
  "backend/controllers/jobApplicationController.js"
  "backend/controllers/applicationController.js"
  "backend/controllers/fraudController.js"
  "backend/controllers/adminController.js"
  "backend/controllers/userController.js"
  "backend/middleware/auditMiddleware.js"
  "backend/routes/jobPostingRoutes.js"
  "backend/routes/resumeRoutes.js"
  "backend/routes/applicationRoutes.js"
  "backend/routes/authRoutes.js"
  "frontend/src/App.jsx"
  "frontend/src/components/CreateJob.jsx"
  "frontend/src/components/ApplyForm.jsx"
  "frontend/src/components/RecruiterDashboard.jsx"
  "frontend/src/components/ResumePage.jsx"
  "frontend/src/components/SkillRecommendationPage.jsx"
  "frontend/src/components/MyApplicationsPage.jsx"
  "frontend/src/components/SubscriptionPage.jsx"
  "frontend/src/components/ProfilePage.jsx"
  "frontend/src/FraudPage.jsx"
  "frontend/src/AuditLogs.jsx"
  "admin_dashboard/app.py"
)

for f in $FILES; do
  if [ -f "$ROOT/$f" ]; then ok "$f"; else bad "MISSING: $f"; fi
done

# ---------- 2. FRONTEND BUILD INTEGRITY ----------
echo ""
echo "🎨 2. FRONTEND BUILD INTEGRITY"
echo "--------------------------------------------------------------"

cd "$ROOT/frontend"

# Check imports match actual files
for comp in ProfilePage ResumePage SkillRecommendationPage MyApplicationsPage SubscriptionPage RecruiterDashboard CreateJob ApplyForm FraudPage AuditLogs; do
  if grep -q "import.*$comp" src/App.jsx 2>/dev/null; then
    if [ -f "src/components/$comp.jsx" ]; then
      ok "Import + file exist: $comp"
    else
      bad "App.jsx imports $comp but src/components/$comp.jsx is MISSING"
    fi
  else
    warn "App.jsx does NOT import $comp"
  fi
done

# Check for syntax errors via a build attempt
echo "   → Testing production build..."
if npm run build > /tmp/vite_build.log 2>&1; then
  ok "Vite production build succeeds (no syntax errors)"
else
  bad "Vite build FAILED — see /tmp/vite_build.log"
  tail -20 /tmp/vite_build.log | sed 's/^/      /'
fi

# ---------- 3. AUTH TOKEN CONSISTENCY (Critical bug from brief) ----------
echo ""
echo "🔐 3. AUTH TOKEN CONSISTENCY"
echo "--------------------------------------------------------------"

if grep -rq "localStorage.setItem(\"auth_token\"" src/ 2>/dev/null; then
  ok "Stores 'auth_token' in localStorage"
else
  warn "No 'auth_token' storage found"
fi

if grep -rq "localStorage.getItem(\"token\")" src/ 2>/dev/null; then
  bad "Still reads 'token' — MISMATCH with 'auth_token' (critical bug)"
else
  ok "No mismatched 'token' read found"
fi

# ---------- 4. SIDEBAR NAVIGATION ----------
echo ""
echo "🧭 4. NAVIGATION & ROUTING"
echo "--------------------------------------------------------------"

if grep -q "currentView" src/App.jsx; then ok "View state (currentView) present"; else bad "No view state"; fi

for v in dashboard jobs create_job applications resume skills profile subscription fraud audit; do
  if grep -q "currentView === \"$v\"" src/App.jsx; then ok "Route: $v"; else warn "Route missing: $v"; fi
done

if grep -q "sidebar" src/App.jsx; then ok "Sidebar navigation present"; else bad "Sidebar navigation MISSING"; fi

# ---------- 5. BACKEND ROUTES ----------
echo ""
echo "🔌 5. BACKEND ROUTE MOUNTING"
echo "--------------------------------------------------------------"

cd "$ROOT/backend"

for route in authRoutes jobPostingRoutes resumeRoutes applicationRoutes userRoutes; do
  if [ -f "routes/$route.js" ]; then
    if grep -q "$route" server.js; then ok "$route mounted in server.js"; else bad "$route exists but NOT mounted in server.js"; fi
  else
    warn "routes/$route.js not found"
  fi
done

# Check Vercel handler (known issue)
if [ -f "$ROOT/backend/api/index.js" ]; then
  if grep -q "jobPostingRoutes" "$ROOT/backend/api/index.js"; then
    ok "Vercel handler mounts job routes"
  else
    warn "Vercel handler may not mount all routes (known issue)"
  fi
fi

# ---------- 6. FILE UPLOAD (Multer) ----------
echo ""
echo "📤 6. FILE UPLOAD (CV / JD / Resume)"
echo "--------------------------------------------------------------"

for pattern in "upload.single('cv')" "upload.single('jdFile')" "upload.single('resume')"; do
  if grep -rq "$pattern" routes/ controllers/ 2>/dev/null; then
    ok "Multer configured: $pattern"
  else
    bad "Missing upload handler: $pattern"
  fi
done

# ---------- 7. RESUME PARSING LIBS ----------
echo ""
echo "📄 7. RESUME PARSING"
echo "--------------------------------------------------------------"

if grep -q "pdf-parse" controllers/resumeController.js 2>/dev/null; then ok "PDF parsing configured"; else warn "pdf-parse not found"; fi
if grep -q "mammoth" controllers/resumeController.js 2>/dev/null; then ok "DOCX parsing configured"; else warn "mammoth not found"; fi

# ---------- 8. SKILL RECOMMENDATION ----------
echo ""
echo "🎯 8. SKILL RECOMMENDATION"
echo "--------------------------------------------------------------"

if grep -rq "adzuna" services/ controllers/ 2>/dev/null; then ok "Adzuna API integration present"; else warn "Adzuna API not found"; fi
if grep -q "skillRecommendation\|recommend\|skillGap" frontend/src/components/SkillRecommendationPage.jsx 2>/dev/null; then ok "Skill page wired"; else warn "Skill page missing logic"; fi

# ---------- 9. FRAUD DETECTION ----------
echo ""
echo "🚨 9. FRAUD DETECTION"
echo "--------------------------------------------------------------"

if [ -f controllers/fraudController.js ]; then
  for fn in flagUserAccount flagJobPosting unflagUserAccount unflagJobPosting getFlaggedEntities; do
    if grep -q "$fn" controllers/fraudController.js; then ok "Fraud fn: $fn"; else warn "Missing fraud fn: $fn"; fi
  done
fi

# ---------- 10. AUDIT LOGS ----------
echo ""
echo "📋 10. AUDIT LOGS"
echo "--------------------------------------------------------------"

if [ -f middleware/auditMiddleware.js ]; then
  if grep -q "POST\|PUT\|PATCH\|DELETE" middleware/auditMiddleware.js; then ok "Audit middleware watches write ops"; fi
else
  bad "Audit middleware missing"
fi
if [ -f models/AuditLog.js ]; then ok "AuditLog model exists"; else bad "AuditLog model missing"; fi

# ---------- 11. SUBSCRIPTION ----------
echo ""
echo "💳 11. SUBSCRIPTION & FEATURED JOBS"
echo "--------------------------------------------------------------"

if grep -rq "29.99\|99.99\|Premium\|Enterprise" frontend/src/components/SubscriptionPage.jsx 2>/dev/null; then ok "Subscription plans present"; else warn "Subscription plans missing"; fi
if grep -rq "featureJob" backend/controllers/ 2>/dev/null; then ok "Feature-job endpoint present"; else warn "featureJob not found"; fi

# ---------- 12. AUTH / ROLE ENFORCEMENT ----------
echo ""
echo "👤 12. AUTH & ROLE ENFORCEMENT"
echo "--------------------------------------------------------------"

if grep -q "jsonwebtoken\|jwt" controllers/authController.js 2>/dev/null; then ok "JWT used in auth"; else bad "JWT missing"; fi
if grep -q "bcrypt" controllers/authController.js 2>/dev/null; then ok "bcrypt password hashing"; else bad "bcrypt missing"; fi

# Check admin routes are protected (critical issue from brief)
if grep -rq "router.get\|router.post" routes/adminRoutes.js 2>/dev/null; then
  if grep -q "auth.*admin\|adminAuth\|isAdmin" routes/adminRoutes.js 2>/dev/null; then
    ok "Admin routes appear protected"
  else
    bad "Admin routes NOT protected — critical security issue"
  fi
fi

echo ""
echo "=============================================================="
echo "📊 SUMMARY"
echo "=============================================================="
echo "   ✅ PASS: $PASS"
echo "   ⚠️  WARN: $WARN"
echo "   ❌ FAIL: $FAIL"
echo "=============================================================="
if [ $FAIL -eq 0 ]; then
  echo "🎉 ALL STATIC CHECKS PASSED — proceed to runtime test (step 3)"
else
  echo "⚠️  Fix the ❌ FAIL items above, then re-run."
fi
