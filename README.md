# Career Portal – Full-Stack Job Recruitment Platform

A full-stack job recruitment platform built with **React.js, Node.js, Express.js, and MongoDB**. The application connects job seekers with recruiters through an organized recruitment workflow, featuring role-based dashboards, job management, application tracking, subscription plans, fraud management, and security middleware.

---

## 📌 Table of Contents

- [Project Overview](#-project-overview)
- [Key Features](#-key-features)
- [User Roles](#-user-roles)
- [Technology Stack](#-technology-stack)
- [Project Architecture](#-project-architecture)
- [Installation and Setup](#-installation-and-setup)
- [Environment Configuration](#-environment-configuration)
- [Application URLs](#-application-urls)
- [API Documentation](#-api-documentation)
- [Security Implementation](#-security-implementation)
- [Subscription Plans](#-subscription-plans)
- [Testing and Verification](#-testing-and-verification)
- [Known Limitations](#-known-limitations)
- [Future Improvements](#-future-improvements)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🚀 Project Overview

Career Portal is designed to simplify the recruitment process by providing separate interfaces and functionalities for three types of users:

1. **Job Seekers:** Browse available jobs, submit applications, upload resumes, and receive skill recommendations.
2. **Recruiters:** Publish job vacancies, manage applicants, and control recruitment activities.
3. **Administrators:** Monitor suspicious activities, manage fraud reports, and review system audit logs.

The platform provides an integrated recruitment environment with dedicated dashboards, application management, subscription functionality, and backend API services.

### Project Objectives

- Simplify the job application and recruitment process.
- Provide dedicated dashboards for different user roles.
- Improve communication between recruiters and applicants.
- Introduce application validation and duplicate prevention.
- Protect backend APIs through security middleware.
- Provide subscription-based features for different user categories.
- Support administrative monitoring and fraud management.

---

## ✨ Key Features

### 👤 Job Seeker Dashboard

- Browse available job opportunities.
- Apply for jobs.
- Upload and manage resumes.
- Track submitted applications.
- View application statuses.
- Update personal profile information.
- Receive skill recommendations.
- Access subscription plans.
- View job availability notifications.

### 🏢 Recruiter Dashboard

- Create and publish job vacancies.
- View posted jobs.
- Review submitted applications.
- Access applicant information.
- Download applicant resumes.
- Remove applicants from recruitment lists.
- Put job postings on hold.
- Resume paused job postings.
- Delete job postings.
- Manage recruiter subscription plans.

### 👑 Admin Dashboard

- Monitor flagged users.
- Monitor flagged job postings.
- Flag suspicious users.
- Remove flags from users.
- Flag suspicious job postings.
- Remove flags from job postings.
- Review administrative audit logs.

### 💳 Subscription Management

The platform provides different subscription plans based on user roles.

- Free subscription plans.
- Premium and Enterprise plans for recruiters.
- Pro and Student Pack plans for job seekers.
- Credit card form validation.
- Subscription selection and backend synchronization.

**Note:** The current payment functionality is a client-side simulation, not a live payment gateway integration.

---

## 👥 User Roles

| Role | Main Responsibilities |
|---|---|
| Job Seeker | Browse jobs, apply, upload resumes, manage profiles |
| Recruiter | Publish jobs, review applicants, manage vacancies |
| Admin | Manage fraud reports, monitor users, review audit logs |

Each role has its own dashboard and navigation structure.

---

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js 18 |
| Frontend Tooling | Vite 5 |
| Backend | Node.js |
| Backend Framework | Express.js 4 |
| Database | MongoDB |
| ODM | Mongoose |
| HTTP Client | Axios |
| Authentication | JWT-based middleware (demo configuration) |
| File Upload | Multer |
| Security Headers | Helmet |
| NoSQL Injection Protection | express-mongo-sanitize |
| HTTP Parameter Protection | HPP |
| Styling | CSS |
| API Communication | REST API |
| Development Environment | macOS, VS Code |

---

## 🏗️ Project Architecture

The project follows a client-server architecture.

```text
Career-portal/
│
├── backend/
│   ├── server.js
│   │
│   ├── routes/
│   │   ├── applicationRoutes.js
│   │   ├── jobPostingRoutes.js
│   │   ├── adminRoutes.js
│   │   ├── skill.js
│   │   └── ...
│   │
│   ├── controllers/
│   │   ├── jobApplicationController.js
│   │   ├── jobPostingController.js
│   │   ├── fraudController.js
│   │   └── ...
│   │
│   ├── models/
│   │   ├── JobPosting.js
│   │   ├── JobApplication.js
│   │   ├── UserProfile.js
│   │   └── ...
│   │
│   ├── middleware/
│   │   ├── auth.js
│   │   └── security.js
│   │
│   └── utils/
│       └── jwt.js
│
└── frontend/
    ├── src/
    │   ├── App.jsx
    │   ├── App.css
    │   ├── AuditLogs.jsx
    │   ├── FraudPage.jsx
    │   │
    │   └── components/
    │       ├── AdminDashboard.jsx
    │       ├── JobBoard.jsx
    │       ├── ApplyForm.jsx
    │       ├── CreateJob.jsx
    │       ├── MyApplicationsPage.jsx
    │       ├── RecruiterDashboard.jsx
    │       ├── ResumePage.jsx
    │       ├── SkillRecommendationPage.jsx
    │       ├── SubscriptionPage.jsx
    │       ├── ProfilePage.jsx
    │       └── PaymentModal.jsx
    │
    ├── package.json
    └── vite.config.js
```

### Architecture Workflow

```text
                 USER
                   |
                   v
          REACT FRONTEND
              (Vite)
                   |
                   v
            AXIOS HTTP
                   |
                   v
          EXPRESS BACKEND
                   |
          +--------+--------+
          |        |        |
          v        v        v
        ROUTES  MIDDLEWARE CONTROLLERS
          |        |        |
          +--------+--------+
                   |
                   v
             MONGODB
                   |
                   v
           DATABASE RESPONSE
                   |
                   v
             FRONTEND UI
```

---

## 💻 Installation and Setup

### Prerequisites

Make sure the following tools are installed:

- Node.js (LTS version recommended)
- npm
- MongoDB
- Git
- Visual Studio Code

### 1. Clone the Repository

```bash
git clone https://github.com/Atef123Ahabab/Career-portal-.git
```

### 2. Navigate to the Project

```bash
cd Career-portal-
```

### 3. Install Backend Dependencies

```bash
cd backend
npm install
```

### 4. Install Frontend Dependencies

Open another terminal:

```bash
cd frontend
npm install
```

### 5. Configure Environment Variables

Create a `.env` file inside the backend directory.

```env
PORT=1008
MONGODB_URI=mongodb://localhost:27017/career_portal
JWT_SECRET=replace_with_a_secure_random_secret
```

Make sure MongoDB is running before starting the backend.

### 6. Start the Application

If the project contains the `start.sh` startup script, run:

```bash
bash start.sh
```

Alternatively, start the backend and frontend separately.

**Backend:**

```bash
cd backend
npm start
```

**Frontend:**

```bash
cd frontend
npm run dev
```

---

## 🌐 Application URLs

| Service | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:1008 |
| Backend Health Check | http://localhost:1008/api/health |

---

## 🔌 API Documentation

The backend provides REST API endpoints for job management, applications, subscriptions, fraud monitoring, and administrative operations.

### Job Seeker APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/jobs` | Retrieve available jobs |
| PUT | `/api/jobs/:jobId/apply` | Submit a job application |
| GET | `/api/jobs/user/:email` | Retrieve user applications |
| POST | `/api/resumes/upload` | Upload a resume |
| GET | `/api/skills/analyze-skills?role=X` | Generate skill recommendations |
| GET/POST | `/api/profile` | Retrieve or update profile |
| PUT | `/api/subscriptions/:planId` | Select a subscription plan |

### Recruiter APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/jobs/employer/:email` | Retrieve recruiter job postings |
| POST | `/api/jobs/create` | Create a job posting |
| GET | `/api/jobs/:jobId/applicants` | Retrieve applicants |
| PUT | `/api/jobs/applications/:id/remove` | Remove an applicant |
| PUT | `/api/jobs/:jobId/status` | Hold or resume a job |
| DELETE | `/api/jobs/:jobId` | Delete a job posting |
| PUT | `/api/subscriptions/:planId` | Update subscription |

### Admin APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/admin/flags` | Retrieve flagged users and jobs |
| PUT | `/api/admin/users/:userId/flag` | Flag a user |
| PUT | `/api/admin/users/:userId/unflag` | Unflag a user |
| PUT | `/api/admin/jobs/:jobId/flag` | Flag a job |
| PUT | `/api/admin/jobs/:jobId/unflag` | Unflag a job |
| GET | `/api/audit-logs` | Retrieve audit logs |

---

## 🔒 Security Implementation

Security measures have been implemented to improve API reliability and protect application data.

### Application Validation

| Security Measure | Implementation |
|---|---|
| Email Validation | Rejects invalid email addresses |
| Phone Validation | Rejects invalid phone numbers |
| Rate Limiting | Limits applications to 5 per email per minute |
| Duplicate Prevention | Prevents repeated applications for the same job |
| Resume URL Sanitization | Blocks unsafe URL schemes and script injection patterns |
| Input Length Restrictions | Limits selected fields to 100 characters |
| Job Ownership Verification | Checks job ownership before status changes |
| ObjectId Validation | Rejects malformed MongoDB ObjectIds |

### Security Middleware

The backend includes the following security packages:

- **Helmet:** Adds HTTP security headers.
- **express-mongo-sanitize:** Helps prevent NoSQL injection.
- **HPP:** Helps prevent HTTP Parameter Pollution.
- **CORS:** Restricts cross-origin requests to configured development origins.

### Important Security Notice

The project has a security middleware baseline, but it is not yet production-ready.

The current implementation still has important security gaps:

- Real JWT authentication is not fully implemented.
- Role-based authorization requires completion.
- IDOR protection requires additional work.
- Password hashing and secure account management need implementation.
- Resume upload file-type and file-size validation need strengthening.
- The payment process is simulated.
- Rate limiting needs a shared store such as Redis for distributed deployment.

**Do not deploy this version with real user accounts, sensitive personal information, or real payment information until these issues have been addressed and tested.**

---

## 💳 Subscription Plans

### Recruiter Plans

| Plan | Price | Features |
|---|---:|---|
| Free | $0 | Basic profile, 5 job postings/month |
| Premium | $29.99 | Unlimited jobs, featured listings, advanced analytics |
| Enterprise | $99.99 | Premium features, custom branding, priority support |

### Job Seeker Plans

| Plan | Price | Features |
|---|---:|---|
| Free | $0 | Basic profile, 5 applications/month |
| Pro Seeker | $19.99 | Unlimited applications, highlighted profile, direct messaging |
| Student Pack | $4.99 | Resume AI review, internship board, career coaching |

*Prices and features reflect the project's configured plans.*

---

## 🧪 Testing and Verification

The backend and frontend were verified using HTTP requests and endpoint checks.

### Backend Health Check

```bash
curl http://localhost:1008/api/health
```

### Frontend Health Check

```bash
curl -I http://localhost:5173
```

### Retrieve Job Listings

```bash
curl http://localhost:1008/api/jobs
```

### Test Application Validation

Expected validation behavior:

| Test Scenario | Expected HTTP Status |
|---|---:|
| Valid application | 200 |
| Invalid email | 400 |
| Invalid phone number | 400 |
| Duplicate application | 409 |
| Exceeded application rate limit | 429 |
| Unauthorized job modification | 403 |
| Malformed MongoDB ObjectId | 400 |

### Additional Security Verification

The following security checks were also performed:

- HTTP security header verification.
- CORS origin verification.
- Duplicate application prevention.
- Application rate-limit verification.
- Job ownership verification.
- Application submission and retrieval.
- Job hold/resume functionality.
- Blocking applications for unavailable jobs.

**Testing note:** These results reflect the development-session verification. They do not constitute a complete automated regression or penetration test.

---

## ⚠️ Known Limitations

The following components require further development before production deployment:

1. Full JWT authentication and authorization.
2. Role-based access control across all protected endpoints.
3. Ownership-based access restrictions for user resources.
4. Secure password hashing using bcrypt or an equivalent.
5. Resume file validation and upload restrictions.
6. Integration with a real payment gateway.
7. Automated backend and frontend testing.
8. CI/CD automation.
9. Database indexing and performance optimization.
10. Distributed rate limiting using Redis.

---

## 🔮 Future Improvements

Potential improvements include:

- Implement complete JWT authentication and refresh-token management.
- Introduce comprehensive RBAC middleware.
- Add secure registration, login, and password recovery.
- Integrate Stripe or another supported payment provider.
- Implement automated testing using Jest, Supertest, and Vitest.
- Add GitHub Actions for continuous integration.
- Improve application monitoring and logging.
- Introduce email notifications for application updates.
- Add advanced job search and filtering.
- Improve resume parsing and AI-powered recommendations.
- Implement pagination and database optimization.
- Add comprehensive security testing.

---

## 🤝 Contributing

Contributions, suggestions, and bug reports are welcome.

To contribute:

1. Fork the repository.
2. Create a feature branch.
3. Implement your changes.
4. Test your changes.
5. Submit a pull request.

```bash
git checkout -b feature/your-feature-name
git add .
git commit -m "feat: describe your changes"
git push origin feature/your-feature-name
```

---

## 👨‍💻 Author

**Atef Ahabab**

GitHub: [@Atef123Ahabab](https://github.com/Atef123Ahabab)

Project Repository: [Career Portal](https://github.com/Atef123Ahabab/Career-portal-)

---

## 📄 License

No license has currently been specified for this repository. All rights are reserved by the copyright holder unless a license is added.

---

**Career Portal – Connecting Job Seekers and Recruiters Through Technology.**
