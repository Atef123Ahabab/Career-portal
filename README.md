# Resume & Job Portal API

A complete full-stack **Resume & Job Portal**: Node.js/Express/MongoDB backend, React (Vite) admin frontend, Streamlit fraud dashboard.

Project report: https://docs.google.com/document/d/1z0mUzlm3ibUF8PoAjRP0Opmjof7yQQB8/edit
Member 2: https://docs.google.com/document/d/1WOtahld1dSIH_rQznd-dm7Y3wlvkjw4gYMXRTT5fFEQ/edit

---

## Project in Brief

Three-tier career portal — employers post jobs, candidates apply, admins detect fraud and audit activity.

- **Backend** — Node.js + Express + MongoDB. 22 REST endpoints, JWT auth, Multer uploads, audit-log middleware.
- **Frontend** — React + Vite admin UI (jobs, fraud, audit, applications).
- **Admin dashboard** — Streamlit fraud monitoring with coloured risk badges.
- **Automation** — Playwright 3/3 + Newman 3/3.

### Run it

    cd backend && npm start                     # -> localhost:1008
    cd frontend && npm run dev                  # -> localhost:5173
    cd admin_dashboard && streamlit run app.py  # -> localhost:8501

### Status — all green

3 services up (HTTP 200), 8 features mapped FE-BE, 6/6 API endpoints 200, 26 jobs + 20 audit logs seeded.

---

## Features

1. Resume Upload & Parsing — PDF/DOC/DOCX, extract skills, CRUD + download
2. Job Posting & Management — create/edit/close, skills search, filters
3. Job Applications & ATS — apply with CV, list applicants, update status
4. Fraud & Spam Detection — flag/unflag users and jobs
5. Audit Logs — auto-log all writes, filterable & paginated
6. Skill Recommendation — GET /api/skills/analyze-skills?role=...
7. Subscriptions — list plans, upgrade/downgrade
8. Profile Management — profiles + bookmarks

---

## Tech Stack

Node.js, Express, MongoDB (Mongoose), Multer, JWT, React 18 + Vite, Streamlit, Playwright, Postman/Newman
Ports: backend 1008, frontend 5173, streamlit 8501

---

## Project Structure

    Career-portal--main/
    ├── run.sh
    ├── backend/          (server.js, models/, controllers/, routes/, middleware/)
    ├── frontend/         (src/api.js, src/components/, vite.config.js)
    ├── admin_dashboard/  (app.py)
    ├── automation/       (api-tests/, playwright/)
    ├── portfolio/        (5 test screenshots)
    └── portfolio-live/   (5 live screenshots)

---

## API Endpoints

### Resume
POST /api/resumes/upload, POST /api/resumes/:resumeId/parse, GET /api/resumes/:resumeId,
GET /api/resumes/user/:userId, PUT /api/resumes/:resumeId, DELETE /api/resumes/:resumeId,
GET /api/resumes/:resumeId/download

### Job Posting
POST /api/jobs/create, GET /api/jobs, GET /api/jobs/:jobId,
GET /api/jobs/employer/:employerId, GET /api/jobs/user/:email (added this session),
PUT /api/jobs/:jobId, PUT /api/jobs/:jobId/close, DELETE /api/jobs/:jobId,
POST /api/jobs/search/skills, PUT /api/jobs/:jobId/apply

### Applications
PUT /api/jobs/:jobId/apply, GET /api/jobs/:jobId/applications,
PUT /api/jobs/applications/:applicationId/status

### Fraud & Spam
PUT /api/admin/users/:userId/flag, PUT /api/admin/users/:userId/unflag,
PUT /api/admin/jobs/:jobId/flag, PUT /api/admin/jobs/:jobId/unflag, GET /api/admin/flags

### Audit Logs
GET /api/audit-logs (query: actionType, entityType, actorId, success, from, to, page, limit)

### Other
GET /api/health, GET /api/profile/:userId, POST /api/profile, POST /api/bookmarks,
GET /api/subscriptions, PUT /api/subscriptions/:planId,
GET /api/skills/analyze-skills?role=<role>

---

## Frontend & Streamlit

Frontend tabs: Jobs, Fraud & Spam, Audit Logs, Applications.

    cd frontend && npm run dev      # -> 5173
    cd frontend && npm run build    # outputs dist/

Streamlit: admin_dashboard/app.py — Fraud Management (coloured risk pills via render_badge) + Audit Logs.

    cd admin_dashboard && streamlit run app.py --server.headless true  # -> 8501

---

## Testing

### Playwright UI tests
    cd automation/playwright && npx playwright test --reporter=html

- Q1 Invalid login — PASS
- Q2 Register -> create job — PASS
- Q3 Full E2E apply — PASS (surfaces 401)

### Postman / Newman
    cd automation/api-tests
    newman run job-portal-api.postman_collection.json --reporters cli,htmlextra --reporter-htmlextra-export newman-report.html

3/3 requests, 5/5 assertions, avg 36ms

---

## Bug Found by Automation

Q3 surfaced a real gap: PUT /api/jobs/:jobId/apply returns 401 "Missing auth token" — frontend/src/api.js does not attach JWT to that endpoint. Documented in Playwright trace.

---

## Session Fix Log — /api/jobs/user/:email

Root cause: Route GET /user/:email was never registered on jobPostingRoutes.js (mounted at /api/jobs in server.js line 67). Controller getEmployerJobs read req.params.employerId while URL param was :email -> undefined -> count:0.

Two-line fix (nothing removed):

1. routes/jobPostingRoutes.js — added:
       router.get("/user/:email", jobPostingController.getEmployerJobs);

2. controllers/jobPostingController.js — in getEmployerJobs, replaced:
       const { employerId } = req.params;
   with:
       const employerId = req.params.email || req.params.employerId;

Verification:

| Endpoint | Before | After |
|---|---|---|
| /api/jobs/user/ahababatef39@gmail.com | 404 | 200, count:1 |
| /api/jobs/user/ahababatef14@gmail.com | 404 | 200, count:0 |
| All 5 other endpoints | 200 | 200 |

Backups: routes/jobPostingRoutes.js.bak, server.js.bak, controllers/jobPostingController.js.bak.

---

## Database Schemas

Resume: userId, fileName, fileType, filePath, skills[], experience[], education[], fullName, email, phone, summary, uploadedAt

JobPosting: employerId, jobTitle, description, requiredSkills[], qualifications[], location, salary{min,max,currency}, jobType, experience{min,max}, status, applicantsCount, deadline

---

## Environment Variables (backend/.env)

    MONGODB_URI=mongodb://localhost:27017/resume-job-portal
    PORT=1008
    NODE_ENV=development
    JWT_SECRET=change_me
    EMAIL_USER=ahababatef14@gmail.com
    EMAIL_PASS=your_16_digit_gmail_app_password
    EMAIL_NOTIFY_ADMIN=true
    ADMIN_NOTIFY_EMAIL=ahababatef14@gmail.com

---

## Response Format

    { "success": true, "message": "Description", "data": { } }

Errors: 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Server Error

---

## Project Journey

- Phase 1 — Backend API: 22 endpoints, 7 models, 12 controllers, 12 routes, JWT, Multer, audit middleware
- Phase 2 — Frontend: 4 tabs, dark theme, Vite proxy
- Phase 3 — Playwright (POM): LoginPage/DashboardPage/JobManagementPage, 3 sequential tests, ~17.3s
- Phase 4 — Postman/Newman: 3 requests, 5 assertions, HTML report
- Phase 5 — Bug discovery + hardening: 401 apply-token bug documented; /api/jobs/user/:email route registered + param fallback

---

## Final Deliverables

| Deliverable | Status | Location |
|---|---|---|
| Backend (22 endpoints) | DONE | backend/ |
| Frontend (React + Vite) | DONE | frontend/ |
| Streamlit admin | DONE | admin_dashboard/ |
| Playwright (Q1, Q2, Q3) | 3/3 | automation/playwright/tests/ |
| Postman collection | DONE | automation/api-tests/ |
| Newman HTML report | 3/3 green | automation/api-tests/newman-report.html |
| Test screenshots | 5 | portfolio/ |
| Live screenshots | 5 | portfolio-live/ |
| Launcher | DONE | run.sh |
| README | DONE | this file |

### Health snapshot

    Backend (1008): 200, Frontend (5173): 200, Streamlit (8501): 200
    /api/health -> 200, /api/jobs -> 200 (26), /api/audit-logs -> 200 (20)
    /api/admin/flags -> 200, /api/subscriptions -> 200, /api/jobs/user/:email -> 200

### Commits on main

    6d4e791  docs: add 5 live website portfolio screenshots
    c58851d  docs: add newman report portfolio screenshot
    cddfbd1  docs: add 4 portfolio screenshots
    2637850  chore: ignore backend test-results
    82b8033  docs: update README with automation section and 401 error handling
    0de8137  chore: stop tracking generated Playwright artifacts
    8295b13  Add Playwright UI tests (3 passing) + Postman API tests + fix backend routes

---

## Screenshots

Test evidence (portfolio/): 01-invalid-login.png, 02-dashboard-after-register.png, 03-job-created.png, 04-application-submitted.png, 05-newman-report.png

Live website (portfolio-live/): 01-login-page.png, 02-dashboard.png, 03-job-management.png, 04-audit-logs.png, 05-fraud-spam.png

---

## Assignment Details

- Course: CSE471 — System Analysis and Design
- Student ID: 22201008
- Stack: Node.js + Express + MongoDB, React + Vite, Streamlit, Playwright, Postman/Newman
- Status: Complete — all services up, all endpoints 200, all automation green.

# run command 
pkill -f "node.*server.js" 2>/dev/null
pkill -f "vite" 2>/dev/null
pkill -f "streamlit" 2>/dev/null

Backend
cd ~/Desktop/Career-portal--main/backend && npm start

Frontend
cd ~/Desktop/Career-portal--main/frontend && npm run dev -- --open

# complete command 
cd ~/Desktop/Career-portal--main/backend && npm start &
cd ~/Desktop/Career-portal--main/frontend && npm run dev -- --open &
cd ~/Desktop/Career-portal--main/admin_dashboard && streamlit run app.py &