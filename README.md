# 🚀 Career Portal – Full-Stack Job Recruitment Platform

A modern, full-stack job recruitment platform designed to connect job seekers with recruiters through an organized and secure recruitment workflow. Built using **React.js, Node.js, Express.js, and MongoDB**, the platform provides dedicated dashboards, job management, application tracking, subscription management, and administrative fraud monitoring.

<!-- TECHNOLOGY BADGES -->

<p align="left">
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/Vite-5-646CFF?style=flat&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Node.js-Backend-339933?style=flat&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express.js-4-000000?style=flat&logo=express&logoColor=white" alt="Express.js" />
  <img src="https://img.shields.io/badge/MongoDB-Database-47A248?style=flat&logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Mongoose-ODM-880000?style=flat&logo=mongoose&logoColor=white" alt="Mongoose" />
  <img src="https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=flat&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Axios-HTTP_Client-5A29E4?style=flat&logo=axios&logoColor=white" alt="Axios" />
  <img src="https://img.shields.io/badge/Helmet-Security-000000?style=flat" alt="Helmet" />
  <img src="https://img.shields.io/badge/JWT-Middleware-000000?style=flat&logo=jsonwebtokens&logoColor=white" alt="JWT" />
  <img src="https://img.shields.io/badge/Multer-File_Upload-orange?style=flat" alt="Multer" />
  <img src="https://img.shields.io/badge/REST-API-02569B?style=flat" alt="REST API" />
  <img src="https://img.shields.io/badge/NoSQL-MongoDB-47A248?style=flat&logo=mongodb&logoColor=white" alt="NoSQL" />
  <img src="https://img.shields.io/badge/Git-Version_Control-F05032?style=flat&logo=git&logoColor=white" alt="Git" />
  <img src="https://img.shields.io/badge/GitHub-Repository-181717?style=flat&logo=github&logoColor=white" alt="GitHub" />
  <img src="https://img.shields.io/badge/Platform-macOS-000000?style=flat&logo=apple&logoColor=white" alt="macOS" />
  <img src="https://img.shields.io/badge/Editor-VS_Code-007ACC?style=flat&logo=visualstudiocode&logoColor=white" alt="VS Code" />
</p>

---

## 📌 Table of Contents

- [Project Overview](#-project-overview)
- [Core Concept](#-core-concept)
- [Key Features](#-key-features)
- [User Roles](#-user-roles)
- [Technology Stack](#-technology-stack)
- [System Architecture](#-system-architecture)
- [Project Structure](#-project-structure)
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
- [Author](#-author)
- [License](#-license)

---

## 🚀 Project Overview

Career Portal is a full-stack web application developed to simplify and improve the recruitment process.

The platform provides three independent role-based dashboards, each designed for a specific category of users.

### Project Objectives

- Create a centralized recruitment platform.
- Simplify job searching and application submission.
- Enable recruiters to publish and manage job vacancies.
- Provide application tracking and resume management.
- Introduce subscription-based platform features.
- Implement administrative fraud monitoring.
- Improve API reliability through input validation and security middleware.
- Establish a scalable client-server application architecture.

## 🧠 Core Concept

The platform follows a simple recruitment workflow:

```text
             CAREER PORTAL
                   |
          +--------+--------+
          |        |        |
          v        v        v
       JOB      RECRUITER  ADMIN
      SEEKER
          |        |        |
          v        v        v
       Browse   Publish   Monitor
        Jobs     Jobs     Activities
          |        |        |
          v        v        v
       Apply    Manage    Fraud
        for    Applicants Management
        Jobs
          |        |        |
          +--------+--------+
                   |
                   v
            CENTRAL DATABASE
                MONGODB
```

---

## ✨ Key Features

### 👤 1. Job Seeker Dashboard

Provides job seekers with tools to explore opportunities and manage their applications.

**Features:**

- Browse available job opportunities.
- Apply for jobs.
- Upload and manage resumes.
- View submitted applications.
- Track application statuses.
- Update personal profile information.
- Receive skill recommendations.
- Access subscription plans.
- View job availability notifications.
- Prevent duplicate job applications.

### 🏢 2. Recruiter Dashboard

Enables recruiters to manage job vacancies and applicants.

**Features:**

- Create and publish job postings.
- View previously published jobs.
- Manage applicant information.
- Review submitted applications.
- Download applicant resumes.
- Remove applicants from recruitment lists.
- Put job postings on hold.
- Resume paused job postings.
- Delete job postings.
- Manage recruiter subscription plans.

### 👑 3. Admin Dashboard

Provides administrative tools for monitoring platform activities.

**Features:**

- Monitor flagged users.
- Monitor flagged job postings.
- Flag suspicious users.
- Unflag previously flagged users.
- Flag suspicious job postings.
- Unflag job postings.
- View administrative audit logs.
- Monitor fraud-related activities.

### 💳 4. Subscription Management

The platform includes role-based subscription plans.

**Features:**

- Different plans for job seekers and recruiters.
- Subscription selection.
- Credit card form validation.
- Payment processing simulation.
- Backend subscription synchronization.
- Subscription-based feature organization.

**Note:** Payment processing is currently simulated. No real payment gateway is integrated.

---

## 👥 User Roles

| User Role | Responsibilities |
|---|---|
| Job Seeker | Search jobs, submit applications, upload resumes and manage profiles |
| Recruiter | Publish jobs, manage vacancies and review applicants |
| Administrator | Monitor suspicious activities, manage fraud reports and review audit logs |

Each role has a dedicated dashboard and navigation structure.

---

## 🛠️ Technology Stack

### Frontend Technologies

| Technology | Purpose |
|---|---|
| React.js 18 | Component-based user interface |
| Vite 5 | Frontend development and build tooling |
| JavaScript ES6+ | Application logic |
| Axios | HTTP requests and API integration |
| CSS | Interface styling |

### Backend Technologies

| Technology | Purpose |
|---|---|
| Node.js | Server-side JavaScript runtime |
| Express.js 4 | Backend framework |
| REST API | Client-server communication |
| JWT Middleware | Token verification infrastructure |
| Multer | File upload handling |

### Database Technologies

| Technology | Purpose |
|---|---|
| MongoDB | NoSQL database |
| Mongoose | MongoDB object modeling |

### Security Technologies

| Technology | Purpose |
|---|---|
| Helmet | HTTP security headers |
| express-mongo-sanitize | NoSQL injection protection |
| HPP | HTTP Parameter Pollution protection |
| CORS | Cross-origin request restrictions |

### Development Tools

| Tool | Purpose |
|---|---|
| Visual Studio Code | Development environment |
| macOS | Development operating system |
| Git | Version control |
| GitHub | Source code hosting |
| npm | Package management |
| cURL | API testing |

---

## 🏗️ System Architecture

The application follows a **client-server architecture** with a React frontend, Express backend, and MongoDB database.

### Architecture Diagram

```text
                 USERS
                   |
                   v
          REACT.JS FRONTEND
                (VITE)
                   |
                   v
            AXIOS HTTP CLIENT
                   |
                   v
           EXPRESS.JS SERVER
                   |
          +--------+--------+
          |        |        |
          v        v        v
        ROUTES  MIDDLEWARE CONTROLLERS
          |        |        |
          +--------+--------+
                   |
                   v
              MONGOOSE
                   |
                   v
               MONGODB
                   |
                   v
             DATABASE DATA
                   |
                   v
             API RESPONSE
                   |
                   v
             REACT FRONTEND
                   |
                   v
              USER INTERFACE
```

### Backend Architecture

The backend is organized into separate modules:

- **Routes:** Define API endpoints.
- **Controllers:** Handle application business logic.
- **Models:** Define MongoDB data structures.
- **Middleware:** Handle authentication and security.
- **Utilities:** Provide reusable helper functions.

### Frontend Architecture

The frontend uses React components to organize the application into reusable sections.

Major components include:

- Job Board
- Application Form
- Recruiter Dashboard
- Admin Dashboard
- Resume Management
- Skill Recommendations
- Subscription Management
- Fraud Management
- Audit Logs

---

## 📂 Project Structure

```text
Career-portal/
│
├── backend/
│   │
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
├── frontend/
│   │
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── AuditLogs.jsx
│   │   ├── FraudPage.jsx
│   │   │
│   │   └── components/
│   │       ├── AdminDashboard.jsx
│   │       ├── JobBoard.jsx
│   │       ├── ApplyForm.jsx
│   │       ├── CreateJob.jsx
│   │       ├── MyApplicationsPage.jsx
│   │       ├── RecruiterDashboard.jsx
│   │       ├── ResumePage.jsx
│   │       ├── SkillRecommendationPage.jsx
│   │       ├── SubscriptionPage.jsx
│   │       ├── ProfilePage.jsx
│   │       ├── PaymentModal.jsx
│   │       ├── SeekerWelcomeNote.jsx
│   │       └── RecruiterWelcomeNote.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

## 💻 Installation and Setup

Follow these instructions to run the project locally on macOS or other supported operating systems.

### Prerequisites

Install the following tools before starting:

- Node.js (LTS recommended)
- npm
- MongoDB
- Git
- Visual Studio Code

### Step 1: Clone the Repository

```bash
git clone https://github.com/Atef123Ahabab/Career-portal-.git
```

### Step 2: Navigate to the Project Directory

```bash
cd Career-portal-
```

### Step 3: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 4: Install Frontend Dependencies

Open another terminal window:

```bash
cd Career-portal-/frontend
npm install
```

If you are already inside the project directory, simply run:

```bash
cd frontend
npm install
```

### Step 5: Configure MongoDB

Make sure your MongoDB server is running.

The default database connection is:

```text
mongodb://localhost:27017/career_portal
```

### Step 6: Configure Environment Variables

Create a `.env` file inside the `backend` directory.

```env
PORT=1008
MONGODB_URI=mongodb://localhost:27017/career_portal
JWT_SECRET=replace_with_a_secure_random_secret
```

Never upload real secrets or credentials to GitHub.

### Step 7: Start the Application

If the root directory contains the `start.sh` script:

```bash
bash start.sh
```

Alternatively, start each service separately.

**Start Backend:**

```bash
cd backend
npm start
```

**Start Frontend:**

```bash
cd frontend
npm run dev
```

---

## 🌐 Application URLs

After successfully starting both services, access the application through:

| Service | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:1008 |
| Backend Health Check | http://localhost:1008/api/health |

---

## 🔌 API Documentation

The backend provides REST API endpoints for job management, applications, subscriptions, administrative operations, and fraud management.

### 👤 Job Seeker APIs

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/jobs` | Retrieve available jobs |
| PUT | `/api/jobs/:jobId/apply` | Submit a job application |
| GET | `/api/jobs/user/:email` | Retrieve user applications |
| POST | `/api/resumes/upload` | Upload a resume |
| GET | `/api/skills/analyze-skills?role=X` | Generate skill recommendations |
| GET/POST | `/api/profile` | Retrieve or update profile |
| PUT | `/api/subscriptions/:planId` | Select subscription plan |

### 🏢 Recruiter APIs

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/jobs/employer/:email` | Retrieve recruiter jobs |
| POST | `/api/jobs/create` | Create a job posting |
| GET | `/api/jobs/:jobId/applicants` | Retrieve applicants |
| PUT | `/api/jobs/applications/:id/remove` | Remove an applicant |
| PUT | `/api/jobs/:jobId/status` | Hold or resume a job |
| DELETE | `/api/jobs/:jobId` | Delete a job posting |
| PUT | `/api/subscriptions/:planId` | Update subscription |

### 👑 Admin APIs

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/admin/flags` | Retrieve flagged users and jobs |
| PUT | `/api/admin/users/:userId/flag` | Flag a user |
| PUT | `/api/admin/users/:userId/unflag` | Unflag a user |
| PUT | `/api/admin/jobs/:jobId/flag` | Flag a job |
| PUT | `/api/admin/jobs/:jobId/unflag` | Unflag a job |
| GET | `/api/audit-logs` | Retrieve audit logs |

---

## 🔒 Security Implementation

Security measures have been introduced to improve API reliability and protect application data.

### Application-Level Validation

| Security Measure | Implementation |
|---|---|
| Email Validation | Rejects invalid email addresses |
| Phone Validation | Rejects invalid phone numbers |
| Rate Limiting | Maximum 5 applications per email per minute |
| Duplicate Prevention | Prevents duplicate applications for the same job |
| Resume URL Sanitization | Blocks unsafe URL schemes and script injection patterns |
| Input Length Restrictions | Limits selected fields to 100 characters |
| Ownership Verification | Checks job ownership before status modifications |
| ObjectId Validation | Rejects malformed MongoDB ObjectIds |

### Security Middleware

**1. Helmet**

Adds HTTP security headers, including:

- Content-Security-Policy
- X-Frame-Options
- Strict-Transport-Security
- X-Content-Type-Options
- Referrer-Policy
- Cross-Origin-Opener-Policy
- Cross-Origin-Resource-Policy

**2. express-mongo-sanitize**

Helps protect against NoSQL injection attacks.

**3. HPP**

Helps prevent HTTP Parameter Pollution.

**4. CORS**

Restricts cross-origin requests to configured development origins.

### Security Status and Production Readiness

The application has an implemented security middleware baseline, but some critical production security requirements remain incomplete.

Outstanding security improvements:

- Full JWT authentication and authorization.
- Role-based access control across protected endpoints.
- IDOR protection for user-specific resources.
- Secure password hashing using bcrypt or an equivalent.
- Resume file type and file size validation.
- Production-ready payment gateway integration.
- Distributed rate limiting using Redis.

**Important:** The current version should be treated as a development project, not a fully production-secure recruitment platform. Do not use real payment credentials or sensitive user information until the outstanding security requirements have been implemented and tested.

---

## 💳 Subscription Plans

The platform provides separate subscription options for recruiters and job seekers.

### Recruiter Subscription Plans

| Plan | Price | Features |
|---|---:|---|
| Free | $0 | Basic profile, 5 job postings/month |
| Premium | $29.99 | Unlimited jobs, featured listings, advanced analytics |
| Enterprise | $99.99 | Premium features, custom branding, priority support |

### Job Seeker Subscription Plans

| Plan | Price | Features |
|---|---:|---|
| Free | $0 | Basic profile, 5 applications/month |
| Pro Seeker | $19.99 | Unlimited applications, highlighted profile, direct messaging |
| Student Pack | $4.99 | Resume AI review, internship board, career coaching |

### Payment Workflow

```text
       SELECT SUBSCRIPTION
               |
               v
       CREDIT CARD MODAL
               |
               v
       FORM VALIDATION
               |
               v
       PROCESSING SIMULATION
               |
               v
       SUCCESS NOTIFICATION
               |
               v
       BACKEND SYNCHRONIZATION
```

**Note:** The payment workflow currently uses a client-side simulation and is not connected to a real payment processor.

---

## 🧪 Testing and Verification

The application has undergone development-stage endpoint and functionality verification using cURL and HTTP requests.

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

### Application Validation Test Cases

| Test Scenario | Expected HTTP Status |
|---|---:|
| Valid application | 200 |
| Invalid email address | 400 |
| Invalid phone number | 400 |
| Duplicate application | 409 |
| Application rate limit exceeded | 429 |
| Unauthorized job modification | 403 |
| Malformed MongoDB ObjectId | 400 |

### Verified Development Checks

- Backend health endpoint.
- Frontend availability.
- Job listing retrieval.
- Application submission and retrieval.
- Email validation.
- Phone validation.
- Duplicate application prevention.
- Application rate limiting.
- Job hold/resume functionality.
- Blocking applications for unavailable jobs.
- Security header verification.
- CORS configuration verification.
- Applicant information and resume link handling.

**Testing disclaimer:** These checks reflect development-session verification. They do not represent a complete automated regression suite, independent security audit, or production load test.

---

## ⚠️ Known Limitations

The following areas require additional implementation:

| Priority | Improvement | Status |
|---|---|---|
| Critical | Full JWT authentication | Pending |
| Critical | Role-based authorization | Pending |
| Critical | IDOR protection | Pending |
| Critical | Secure password hashing | Pending |
| High | Resume upload validation | Pending |
| High | Real payment gateway | Pending |
| High | Automated backend/frontend tests | Pending |
| Medium | CI/CD pipeline | Pending |
| Medium | Database indexing | Pending |
| Medium | Redis-based distributed rate limiting | Pending |

---

## 🔮 Future Improvements

Planned improvements include:

- Complete authentication and authorization architecture.
- Secure registration and login functionality.
- Role-based access control.
- Password hashing and password recovery.
- Resume upload validation and secure storage.
- Real payment gateway integration.
- Automated testing with Jest and Supertest.
- Frontend testing using Vitest.
- Continuous integration using GitHub Actions.
- Improved logging and application monitoring.
- Email notifications for recruitment activities.
- Advanced job search and filtering.
- AI-powered resume analysis.
- Improved database performance and indexing.
- Comprehensive security testing.

---

## 🤝 Contributing

Contributions, suggestions, and bug reports are welcome.

To contribute:

1. Fork the repository.
2. Create a new feature branch.
3. Implement your changes.
4. Test your implementation.
5. Commit your changes.
6. Submit a pull request.

Example:

```bash
git checkout -b feature/your-feature-name

git add .

git commit -m "feat: add your feature"

git push origin feature/your-feature-name
```

---

## 👨‍💻 Author

**Atef Ahabab**

- GitHub: [@Atef123Ahabab](https://github.com/Atef123Ahabab)
- Repository: [Career Portal](https://github.com/Atef123Ahabab/Career-portal-)

---

## 📄 License

No license has currently been specified for this repository. Add an appropriate LICENSE file if you intend to distribute the project under an open-source license.

---

<p align="center">
  <b>Career Portal</b>
  <br/>
  Connecting Job Seekers and Recruiters Through Technology.
  <br/><br/>
  Built with ❤️ using React, Node.js, Express, and MongoDB.
</p>
