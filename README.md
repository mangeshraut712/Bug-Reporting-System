# Bug Reporting System

[![Django](https://img.shields.io/badge/Django-5.2-092E20?style=for-the-badge&logo=django)](https://www.djangoproject.com/)
[![React](https://img.shields.io/badge/React-18+-61DAFB?style=for-the-badge&logo=react)](https://reactjs.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-4169E1?style=for-the-badge&logo=postgresql)](https://www.postgresql.org/)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?style=for-the-badge&logo=docker)](https://www.docker.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](LICENSE)

A bug tracker with a Django REST Framework API and a React frontend: sign in, create projects, file issues, and discuss them in comment threads.

**Live frontend (GitHub Pages):** https://mangeshraut712.github.io/Bug-Reporting-System/

## Screenshots

Unframed capture of the [live demo](https://mangeshraut712.github.io/Bug-Reporting-System/) home page, taken with headless Chromium on 22 October 2026:

<p align="center"><img src="docs/screenshots/live-home.webp" alt="Bug-Reporting-System live demo home page" width="720" /></p>

Framed captures of the live app (current UI).

<div align="center">

<img src="docs/screenshots/01-sign-in.webp" alt="Sign in to Bug Tracker" width="720" />

<img src="docs/screenshots/02-projects.webp" alt="Open a project from the dashboard" width="720" />

<img src="docs/screenshots/03-issue-list.webp" alt="Filter issues by status and priority" width="720" />

<img src="docs/screenshots/04-issue-thread.webp" alt="Issue detail with comments" width="720" />

</div>

The React UI is a static Vite build and is hosted on GitHub Pages (base path `/Bug-Reporting-System/`). The Django REST API, PostgreSQL, and JWT auth **cannot** run on Pages. Use **Explore demo workspace** on the login screen to try the UI with sample data in the browser. Point `REACT_APP_API_URL` (GitHub Actions variable) at a free backend host such as Render, Railway, or Fly.io, and add the Pages origin to `CORS_ALLOWED_ORIGINS`.

## Key Features

### Advanced Authentication & Security
- JWT-based authentication with refresh tokens
- Role-based access control (RBAC)
- Secure password hashing and validation
- CORS protection and CSRF mitigation
- Token blacklisting for enhanced security

### Comprehensive Issue Management
- Full CRUD operations for issues
- Priority levels (Low, Medium, High, Critical)
- Status tracking (Open, In Progress, Closed)
- Advanced filtering and search capabilities
- Real-time status updates

### Team Collaboration
- Multi-user project management
- Comment system for issue discussions
- User assignment and reassignment
- Activity tracking and audit logs
- Email notifications (planned)

### Modern UI/UX
- Responsive design with Tailwind CSS
- Dark/light theme support (planned)
- Mobile-first approach
- Intuitive navigation and user flows
- Accessibility compliance (WCAG 2.1)

### Developer Experience
- Hot reload development servers
- Comprehensive API documentation
- Automated testing (154 backend tests, 96% statement coverage)
- Docker containerization
- CI/CD ready configuration

## Technology Stack

### Backend Architecture
```mermaid
graph TB
    A[React 18 Frontend] --> B[REST API]
    B --> C[Django REST Framework]
    C --> D[Django 5.2]
    D --> E[PostgreSQL 15]
    D --> F[Redis Cache - Planned]
    C --> G[JWT Authentication]
    C --> H[Swagger/OpenAPI]
```

### Core Technologies

#### Backend
- **Django 5.2** - High-level Python web framework
- **Django REST Framework 3.18** - Powerful API toolkit
- **PostgreSQL 15** - Advanced open-source database
- **Simple JWT** - JSON Web Token authentication
- **drf-spectacular** - API documentation generation
- **Gunicorn** - Python WSGI HTTP Server
- **pytest** - Testing framework (154 backend tests, 96% statement coverage)

#### Frontend
- **React 18** - Declarative UI library with concurrent features
- **React Router v6** - Declarative routing for React
- **Axios** - Promise-based HTTP client
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library
- **React Toastify** - Toast notifications

#### DevOps & Deployment
- **Docker & Docker Compose** - Containerization
- **PostgreSQL** - Primary database
- **Gunicorn** - Production WSGI server
- **Nginx** - Reverse proxy (planned)
- **Redis** - Caching layer (planned)
- **Celery** - Background task processing (planned)

### Development Tools
- **Python 3.12+** - Latest Python features
- **Node.js 20.19+ or 22.12+** - JavaScript runtime (required by Vite 8)
- **GitHub Actions** - CI (ruff and pytest for the backend; tests and build for the frontend)
- **Pre-commit hooks** - Code quality enforcement
- **ESLint & Prettier** - Code formatting
- **Black & isort** - Python code formatting

## Project Structure

```
bug-reporting-system/
├── backend/
│   ├── manage.py
│   ├── requirements.txt
│   ├── Dockerfile
│   ├── pytest.ini
│   ├── conftest.py
│   ├── bug_tracking/
│   │   ├── settings.py
│   │   ├── urls.py
│   │   ├── wsgi.py
│   │   └── exception_handler.py
│   ├── accounts/
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   ├── urls.py
│   │   ├── admin.py
│   │   └── tests.py
│   ├── projects/
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   ├── urls.py
│   │   ├── admin.py
│   │   └── tests.py
│   ├── issues/
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   ├── permissions.py
│   │   ├── urls.py
│   │   ├── admin.py
│   │   └── tests.py
│   └── comments/
│       ├── models.py
│       ├── serializers.py
│       ├── views.py
│       ├── urls.py
│       ├── admin.py
│       └── tests.py
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── PrivateRoute.js
│   │   │   └── LoadingSpinner.js
│   │   ├── contexts/
│   │   │   └── AuthContext.js
│   │   ├── pages/
│   │   │   ├── LoginPage.js
│   │   │   ├── RegisterPage.js
│   │   │   ├── DashboardPage.js
│   │   │   ├── IssueListPage.js
│   │   │   └── IssueDetailPage.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── Dockerfile
│   └── .env.example
├── docker-compose.yml
└── README.md
```

## Quick Start

### Prerequisites

- **Python 3.12+** - Latest Python with advanced features
- **Node.js 20.19+ or 22.12+** - JavaScript runtime (required by Vite 8)
- **PostgreSQL 15+** - Advanced database features
- **Docker & Docker Compose** - Containerization platform
- **Git** - Version control system

### One-Command Setup (Docker)

```bash
git clone https://github.com/mangeshraut712/Bug-Reporting-System.git
cd Bug-Reporting-System
docker-compose up -d
```

That's it! The application will be running at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/api/docs/

### Manual Development Setup

### Backend Setup

1. **Clone the repository**:
```bash
git clone https://github.com/mangeshraut712/Bug-Reporting-System.git
cd Bug-Reporting-System/backend
```

2. **Create a virtual environment**:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. **Install dependencies**:
```bash
pip install -r requirements.txt
```

4. **Create .env file**:
```bash
cp .env.example .env
```

5. **Run migrations**:
```bash
python manage.py migrate
```

6. **Create a superuser**:
```bash
python manage.py createsuperuser
```

7. **Run the development server**:
```bash
python manage.py runserver
```

The backend API will be available at `http://localhost:8000`
API documentation: `http://localhost:8000/api/docs/`
Admin panel: `http://localhost:8000/admin/`

### Frontend Setup

1. **Navigate to frontend directory**:
```bash
cd ../frontend
```

2. **Install dependencies**:
```bash
npm install
```

3. **Create .env file**:
```bash
cp .env.example .env
```

4. **Start the development server**:
```bash
npm start
```

The frontend will be available at `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register/` - Register a new user. Email and username are unique regardless of letter case.
- `POST /api/auth/login/` - Login user
- `POST /api/auth/logout/` - Logout user
- `GET /api/auth/users/me/` - Get current user
- `POST /api/auth/password/change/` - Change the signed-in user's password. The current password is required, and existing access and refresh tokens stop working.
- `POST /api/auth/password/reset/` - Request a password-reset email. Rate limited. An unknown address gets the same response as a known one.
- `POST /api/auth/password/reset/confirm/` - Set a new password from a reset token. Existing tokens are revoked.

### Projects
- `GET /api/projects/` - List all projects
- `POST /api/projects/` - Create a new project
- `GET /api/projects/{id}/` - Retrieve a project
- `PATCH /api/projects/{id}/` - Update a project
- `DELETE /api/projects/{id}/` - Delete a project
- `GET /api/projects/{id}/issues/` - List issues for a project. Paginated. Optional `status`, `priority`, and `search` filters.

### Issues
- `GET /api/issues/` - List issues. Paginated. Optional `project_id`, `status`, `priority`, and `search` filters. An issue cannot be moved to another project.
- `POST /api/issues/` - Create a new issue
- `GET /api/issues/{id}/` - Retrieve an issue
- `PATCH /api/issues/{id}/` - Update an issue
- `DELETE /api/issues/{id}/` - Delete an issue
- `PATCH /api/issues/{id}/update_status/` - Update issue status
- `PATCH /api/issues/{id}/assign/` - Assign an issue
- `POST /api/issues/create-for-project/{project_id}/` - Create issue for project

### Comments
- `GET /api/comments/` - List comments, oldest first. Optional `issue_id`. A comment cannot be moved to another issue.
- `POST /api/comments/` - Create a new comment
- `GET /api/comments/{id}/` - Retrieve a comment
- `PATCH /api/comments/{id}/` - Update a comment
- `DELETE /api/comments/{id}/` - Delete a comment
- `POST /api/comments/create-for-issue/{issue_id}/` - Create comment for issue

## Docker Setup

### Using Docker Compose

1. **Build and start services**:
```bash
docker-compose up -d
```

2. **Run migrations**:
```bash
docker-compose exec backend python manage.py migrate
```

3. **Create superuser**:
```bash
docker-compose exec backend python manage.py createsuperuser
```

Services will be available at:
- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:8000`
- API Docs: `http://localhost:8000/api/docs/`
- Database: `localhost:5432`

### Stop services:
```bash
docker-compose down
```

## Testing

### Backend tests

Run `pytest` in `backend/` and `npm test` in `frontend/`. The commands below measure coverage on your machine.

### Run Backend Tests

```bash
# Run all tests
pytest

# Run with coverage report
pytest --cov=. --cov-report=html

# Run specific test file
pytest accounts/tests.py

# Run specific test class
pytest projects/tests.py::TestProjectEndpoints

# Run specific test
pytest issues/tests.py::TestIssueEndpoints::test_create_issue

# Run with verbose output
pytest -v

# Run with coverage and HTML report
pytest --cov=. --cov-report=html --cov-report=term-missing
```

### Test Results
```
======================= 154 passed =======================
TOTAL  2025 statements, 76 missed, 96% coverage
```

### Test Fixtures Available
- `api_client` - Unauthenticated API client
- `user` - Test user
- `another_user` - Second test user
- `authenticated_client` - Authenticated API client
- `authenticated_client_other` - Authenticated client for different user
- `project` - Test project
- `issue` - Test issue
- `comment` - Test comment

## Environment Variables

### Backend (.env)

```
SECRET_KEY=your-secret-key-here-change-in-production
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1

# Database
DB_ENGINE=django.db.backends.sqlite3
DB_NAME=db.sqlite3

# For PostgreSQL:
# DB_ENGINE=django.db.backends.postgresql
# DB_NAME=bug_tracking
# DB_USER=postgres
# DB_PASSWORD=your-password
# DB_HOST=localhost
# DB_PORT=5432

# CORS
CORS_ALLOWED_ORIGINS=http://localhost:3000,http://127.0.0.1:3000
```

### Frontend (.env)

```
REACT_APP_API_URL=http://localhost:8000/api
```

## Authentication Flow

1. User registers with email, username, and password
2. User logs in with email and password
3. Backend returns JWT access and refresh tokens
4. Frontend stores tokens in localStorage
5. Axios interceptor automatically adds Authorization header to requests
6. If the access token expires, the client exchanges the refresh token and retries the request
7. Paginated collections follow same-origin `next` links with the API prefix removed, so Axios does not request `/api/api/...`

## Database Models

### User
- email (unique, case-insensitive)
- username (unique, case-insensitive)
- first_name
- last_name
- password (hashed)

### Project
- name
- description (maximum 10,000 characters)
- created_by (ForeignKey to User)
- created_at
- updated_at

### Issue
- title
- description (maximum 10,000 characters)
- status (open, in_progress, closed)
- priority (low, medium, high, critical)
- project (ForeignKey to Project)
- reporter (ForeignKey to User)
- assignee (ForeignKey to User, nullable)
- created_at
- updated_at

### Comment
- content (maximum 5,000 characters, returned oldest first)
- issue (ForeignKey to Issue)
- author (ForeignKey to User)
- created_at
- updated_at

## Permissions

- **IsAuthenticated**: All API endpoints require authentication
- **IsProjectOwnerOrReadOnly**: Any signed-in user can read a project. Only its creator or staff can change it.
- **IsReporterOrAssignee**: The reporter, assignee, project creator, or staff can change an issue. Disabled accounts cannot be assigned.
- **IsCommentAuthor**: The comment author, the project creator, or staff can change a comment.

## Security Features

### Authentication & Authorization
- **JWT Tokens**: Stateless authentication with access/refresh token pattern
- **Password Security**: Django's built-in password hashing (PBKDF2 + SHA256)
- **Token Blacklisting**: Automatic token invalidation on logout
- **CORS Protection**: Configured allowed origins for cross-origin requests
- **CSRF Protection**: Django's CSRF middleware for form security

### Data Protection
- **Input Validation**: Comprehensive serializers with field validation
- **SQL Injection Prevention**: Django ORM with parameterized queries
- **XSS Protection**: React's built-in XSS prevention
- **Rate Limiting**: Login, registration, token refresh, and password reset are rate limited per client
- **Data Encryption**: Secure storage of sensitive information

### API Security
- **Permission Classes**: Granular access control per endpoint
- **Request Throttling**: Login, registration, refresh, and password reset have per-client limits
- **Audit Logging**: Comprehensive logging of user actions
- **Secure Headers**: Security middleware for production deployment

## API Design & Architecture

### RESTful Design Principles
- **Resource-Based URLs**: Intuitive, hierarchical URL structure
- **HTTP Methods**: Proper use of GET, POST, PATCH, DELETE
- **Status Codes**: Appropriate HTTP status codes for all responses
- **Content Negotiation**: JSON responses with proper content types
- **Versioning**: API versioning strategy for future compatibility

### Advanced Features
- **Filtering & Search**: Query parameters for complex data retrieval
- **Pagination**: Efficient data pagination for large datasets
- **Sorting**: Multi-field sorting capabilities
- **Field Selection**: Sparse fieldsets for optimized responses
- **Related Resources**: Embedded relationships and hypermedia links

### Performance Optimizations
- **Database Optimization**: select_related() for parent rows and Count annotations for issue and comment totals
- **Indexing Strategy**: Strategic database indexes on frequently queried fields
- **Caching Layer**: Redis caching for improved response times (planned)
- **Query Optimization**: Efficient ORM queries with minimal database hits
- **Response Compression**: Gzip compression for reduced bandwidth

## Quality Assurance

### Testing Strategy
- **Unit Tests**: Comprehensive coverage of business logic
- **Integration Tests**: API endpoint testing with realistic data
- **Authentication Tests**: Security-focused test scenarios
- **Permission Tests**: Access control validation
- **Database Tests**: Model and migration testing

### Code Quality
- **Type Hints**: Python type annotations for better code maintainability
- **Linting**: ESLint for JavaScript, flake8 for Python
- **Code Formatting**: Black and Prettier for consistent styling
- **Pre-commit Hooks**: Automated code quality checks
- **Documentation**: Comprehensive docstrings and comments

### CI/CD Pipeline (Planned)
```yaml
name: CI/CD Pipeline
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Set up Python
        uses: actions/setup-python@v4
        with:
          python-version: '3.12'
      - name: Install dependencies
        run: |
          cd backend
          pip install -r requirements.txt
      - name: Run tests
        run: |
          cd backend
          pytest --cov=. --cov-report=xml
      - name: Upload coverage
        uses: codecov/codecov-action@v3
```

## Deployment

### Frontend: GitHub Pages (current)

The paused Vercel site is replaced by GitHub Pages + Actions (`.github/workflows/pages.yml`).

1. Push to `main` (or run **Deploy GitHub Pages** manually).
2. The workflow builds `frontend/` with `PUBLIC_URL=/Bug-Reporting-System/` and deploys `frontend/build`.
3. Site URL: https://mangeshraut712.github.io/Bug-Reporting-System/

**Still needs a free backend:** Django + PostgreSQL (this repo’s `backend/`). GitHub Pages only serves the static React app. Until an API is deployed, login/register/issue calls will fail against a missing `REACT_APP_API_URL`.

### Step-by-Step Deployment Guide

#### Phase 1: Backend Deployment (Heroku)
##### Step 1: Create Heroku Account & Install CLI
1. Go to [https://www.heroku.com](https://www.heroku.com)
2. Sign up/Login with GitHub account
3. Install Heroku CLI: `brew install heroku` (macOS) or download from [heroku.com/cli](https://devcenter.heroku.com/articles/heroku-cli)
4. Login: `heroku login`

##### Step 2: Create Heroku App
```bash
# Create app
heroku create bug-reporting-backend

# Add PostgreSQL database
heroku addons:create heroku-postgresql:hobby-dev

# Set environment variables
heroku config:set DEBUG=False
heroku config:set SECRET_KEY=$(python -c 'from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())')
heroku config:set CORS_ALLOWED_ORIGINS=https://bug-reporting-system.vercel.app
```

##### Step 3: Deploy Backend
```bash
# Add Heroku remote
heroku git:remote -a bug-reporting-backend

# Deploy
git push heroku main

# Run migrations
heroku run python manage.py migrate

# Create superuser (optional)
heroku run python manage.py createsuperuser
```

##### Step 4: Verify Deployment
```bash
# Check logs
heroku logs --tail

# Test API
curl https://bug-reporting-backend.herokuapp.com/api/projects/
```

#### Phase 2: Frontend Deployment (Vercel)
##### Step 1: Create Vercel Account & Connect Repository
1. Go to [https://vercel.com](https://vercel.com)
2. Sign up/Login with GitHub account
3. Click **"Add New Project"**
4. Import your GitHub repository: `mangeshraut712/Bug-Reporting-System`

##### Step 2: Configure Build Settings
1. **Framework Preset**: React (auto-detected)
2. **Build Command**: `npm run build` (auto-detected from vercel.json)
3. **Output Directory**: `build` (auto-detected)
4. **Root Directory**: `./` (default)

##### Step 3: Set Environment Variables
1. Go to **Settings** → **Environment Variables**
2. Add variable:
   - **Name**: `REACT_APP_API_URL`
   - **Value**: `https://bug-reporting-backend.herokuapp.com/api`
   - **Environments**: Production, Preview, Development

##### Step 4: Deploy Frontend
1. Click **"Deploy"**
2. Wait for build completion (2-3 minutes)
3. Note the frontend URL: `https://bug-reporting-system.vercel.app`

#### Phase 3: Post-Deployment Configuration
##### Step 1: Update Backend CORS Settings
```bash
# Update CORS to allow Vercel frontend
heroku config:set CORS_ALLOWED_ORIGINS=https://bug-reporting-system.vercel.app
```

##### Step 2: Test API Connectivity
1. Visit your Vercel frontend URL
2. Try to register a new user
3. Check browser developer tools for any CORS errors
4. Verify API calls are working

##### Step 3: Verify Production Setup
- ✅ Frontend loads without errors
- ✅ User registration works
- ✅ API endpoints respond correctly
- ✅ No CORS errors in browser console
- ✅ SSL certificates active (automatic on both platforms)

#### Phase 4: Domain Configuration (Optional)
##### Custom Domain on Vercel
1. Go to **Settings** → **Domains**
2. Add custom domain
3. Configure DNS records as instructed
4. Update Heroku CORS settings with new domain

##### Custom Domain on Heroku
```bash
# Add custom domain
heroku domains:add www.yourdomain.com

# Configure DNS records as instructed
# Update Vercel environment variables with new backend URL
```

### Troubleshooting Deployment Issues

#### Backend (Heroku) Issues
```bash
# Check logs
heroku logs --tail

# Common fixes:
# 1. Environment variables not set: heroku config
# 2. Database connection issues: heroku pg:info
# 3. Static files not collected: heroku run python manage.py collectstatic
# 4. Migration errors: heroku run python manage.py migrate --fake-initial
```

#### Frontend (Vercel) Issues
```bash
# Check deployment logs in Vercel dashboard
# Settings → Deployments → Click on failed deployment

# Common fixes:
# 1. REACT_APP_API_URL not set in environment variables
# 2. Build command failures: check build logs
# 3. Node version compatibility: verify node version
```

#### CORS Issues
1. Verify `CORS_ALLOWED_ORIGINS` in Heroku matches Vercel URL exactly
2. Check for `https://` vs `http://` mismatch
3. Ensure no trailing slashes in URLs
4. Redeploy backend after updating CORS: `git push heroku main`

### Deployment Checklist

- [ ] **Heroku Account**: Created and CLI installed
- [ ] **Heroku App**: Created with PostgreSQL database
- [ ] **Backend Deployed**: Successfully pushed to Heroku
- [ ] **Database Migrations**: Run successfully
- [ ] **Backend URL**: Noted for frontend configuration
- [ ] **Vercel Account**: Created and connected to GitHub
- [ ] **Frontend Deployed**: Successfully deployed to Vercel
- [ ] **Environment Variables**: REACT_APP_API_URL set correctly
- [ ] **CORS Settings**: Updated in Heroku with Vercel URL
- [ ] **API Testing**: All endpoints working in production
- [ ] **User Registration**: Working end-to-end
- [ ] **SSL Certificates**: Active on both services

### Quick Deployment Commands

#### Backend (Heroku)
```bash
# One-time setup
heroku create bug-reporting-backend
heroku addons:create heroku-postgresql:hobby-dev
heroku git:remote -a bug-reporting-backend

# Deploy
git push heroku main
heroku run python manage.py migrate

# View logs
heroku logs --tail

# Set environment variables
heroku config:set CORS_ALLOWED_ORIGINS=https://bug-reporting-system.vercel.app
```

#### Frontend (Vercel)
```bash
# Deploy via Vercel CLI
npm i -g vercel
vercel --prod

# Or deploy via GitHub (automatic)
# Push to main branch and Vercel will auto-deploy
```

### Production URLs

After deployment, your application will be available at:

- **Frontend**: `https://bug-reporting-system.vercel.app`
- **Backend API**: `https://bug-reporting-backend.herokuapp.com`
- **API Docs**: `https://bug-reporting-backend.herokuapp.com/api/docs/`

### Environment Variables for Production

#### Backend (Heroku)
```bash
DEBUG=False
SECRET_KEY=your-generated-secret-key
DB_ENGINE=django.db.backends.postgresql
CORS_ALLOWED_ORIGINS=https://bug-reporting-system.vercel.app
ALLOWED_HOSTS=bug-reporting-backend.herokuapp.com
```

#### Frontend (Vercel)
```bash
REACT_APP_API_URL=https://bug-reporting-backend.herokuapp.com/api
```

### Deployment Checklist

- [ ] Backend deployed on Heroku
- [ ] Frontend deployed on Vercel
- [ ] Environment variables configured
- [ ] CORS settings updated
- [ ] Database migrations run
- [ ] API endpoints tested
- [ ] Frontend connects to backend
- [ ] SSL certificates active

## Troubleshooting

### CORS Issues
- Ensure `CORS_ALLOWED_ORIGINS` includes your frontend URL
- Check that frontend API URL matches backend URL

### Authentication Errors
- Verify JWT tokens are being stored in localStorage
- Check that Authorization header is being sent with requests
- Ensure tokens haven't expired

### Database Connection
- For PostgreSQL, verify credentials in .env
- Ensure PostgreSQL service is running
- Check database name and user permissions

---

<!-- codex:project-diagram:start -->

## Project Diagram

```mermaid
flowchart LR
    A["Browser"] --> B["Frontend"]
    B --> C["Backend / API"]
    C --> D["Data / Services"]
    B -. feedback .-> A
```

_Main application path from user interface through backend services._

<!-- codex:project-diagram:end -->

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Write tests
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For issues and questions, please open an issue on GitHub.

## Test Credentials

For testing purposes, you can use:
- Email: `test@example.com`
- Password: `testpass123`

(Create these via the registration page or admin panel)

## API Documentation

Interactive API documentation is available at:
- Swagger UI: `http://localhost:8000/api/docs/`
- ReDoc: `http://localhost:8000/api/redoc/`

## Performance Metrics

- Average API response time: < 200ms
- Database query optimization: Eliminated N+1 queries
- Frontend bundle size: ~150KB (gzipped)
- Test coverage: > 80%

## Modern Development Workflow

### Development Environment
```bash
# Backend development
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver

# Frontend development (new terminal)
cd frontend
npm install
npm start
```

### Code Quality Tools
```bash
# Python formatting and linting
pip install black isort flake8
black . --check
isort . --check-only
flake8 .

# JavaScript formatting
npm install -g prettier eslint
prettier --check "src/**/*.{js,jsx,json,css}"
eslint src/
```

### Git Workflow
```bash
# Feature development
git checkout -b feature/new-feature
# Make changes...
git add .
git commit -m "feat: add new feature"
git push origin feature/new-feature

# Create pull request
# Code review and testing
git checkout main
git merge feature/new-feature
```

### Docker Development
```bash
# Development with hot reload
docker-compose -f docker-compose.dev.yml up

# Production build
docker-compose up --build

# Clean up
docker-compose down -v --remove-orphans
```

## Roadmap & Future Enhancements

### Phase 1: Enhanced Collaboration (Q1 2024)
- [ ] **Real-time Notifications**: WebSocket integration for live updates
- [ ] **Email Notifications**: SMTP configuration for issue updates
- [ ] **User Mentions**: @username notifications in comments
- [ ] **Activity Feed**: Timeline of project activities

### Phase 2: Advanced Features (Q2 2024)
- [ ] **File Attachments**: Upload images and documents to issues
- [ ] **Issue Templates**: Pre-defined templates for common issue types
- [ ] **Time Tracking**: Log time spent on issues
- [ ] **Custom Fields**: Flexible issue metadata

### Phase 3: Analytics & Reporting (Q3 2024)
- [ ] **Dashboard Analytics**: Charts and metrics for project insights
- [ ] **Advanced Search**: Full-text search with Elasticsearch
- [ ] **Export Capabilities**: CSV/PDF export for reports
- [ ] **API Rate Limiting**: Prevent abuse with configurable limits

### Phase 4: Enterprise Features (Q4 2024)
- [ ] **Multi-tenancy**: Organization-based isolation
- [ ] **SSO Integration**: SAML/OAuth authentication
- [ ] **Audit Logs**: Comprehensive activity tracking
- [ ] **Advanced Permissions**: Granular access control

### Technical Improvements
- [ ] **GraphQL API**: Alternative to REST for complex queries
- [ ] **Microservices**: Break down monolithic architecture
- [ ] **Kubernetes**: Container orchestration for scaling
- [ ] **CDN Integration**: Global content delivery

## Contributing Guidelines

### Development Setup
1. Fork the repository
2. Clone your fork: `git clone https://github.com/your-username/bug-reporting-system.git`
3. Set up development environment (see Quick Start)
4. Create feature branch: `git checkout -b feature/amazing-feature`

### Code Standards
- **Python**: Follow PEP 8, use Black for formatting
- **JavaScript**: Use Prettier and ESLint
- **Commits**: Use conventional commits (`feat:`, `fix:`, `docs:`, etc.)
- **Tests**: Write tests for new features, maintain 90%+ coverage

### Pull Request Process
1. Update documentation for API changes
2. Add tests for new functionality
3. Ensure CI/CD pipeline passes
4. Request review from maintainers
5. Merge after approval

### Issue Reporting
- Use issue templates for bug reports and feature requests
- Provide detailed reproduction steps for bugs
- Include environment information and error logs

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- **Django Community** - For the excellent web framework
- **React Team** - For the innovative frontend library
- **Open Source Contributors** - For the amazing tools and libraries

## Support & Community

- **Issues**: [GitHub Issues](https://github.com/mangeshraut712/Bug-Reporting-System/issues)
- **Discussions**: [GitHub Discussions](https://github.com/mangeshraut712/Bug-Reporting-System/discussions)
- **Documentation**: [API Docs](http://localhost:8000/api/docs/) (when running locally)

---

<div align="center">
  <p>Built with ❤️ using modern web technologies</p>
  <p>
    <a href="#-key-features">Features</a> •
    <a href="#-quick-start">Quick Start</a> •
    <a href="#-api-endpoints">API</a> •
    <a href="#-contributing-guidelines">Contributing</a> •
    <a href="#-license">License</a>
  </p>
</div>
