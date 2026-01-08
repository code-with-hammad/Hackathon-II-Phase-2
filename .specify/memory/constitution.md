<!-- SYNC IMPACT REPORT (Generated: 2026-01-08)
VERSION BUMP: 1.0.0 (Initial Phase II Constitution)
- Phase I (console app) → Phase II (multi-user web application with JWT authentication and Neon PostgreSQL)
- All 6 core principles established for Phase II governance
- Technology stack, security model, and monorepo structure defined
- Development workflow locked to Spec-Kit Plus + Claude Code agents

MODIFIED PRINCIPLES: None (initial constitution)
ADDED SECTIONS:
  ✅ Technology Stack & Tools
  ✅ Authentication & Security Model
  ✅ API Specification
  ✅ Monorepo Structure
  ✅ Development Workflow

TEMPLATES REQUIRING UPDATES:
  ✅ spec-template.md - Verified compatible
  ✅ plan-template.md - Verified compatible
  ✅ tasks-template.md - Verified compatible
  ✅ phr-template.prompt.md - Verified compatible

FOLLOW-UP ITEMS: None deferred
-->

# The Evolution of Todo - Phase II Constitution

## Executive Summary

The Evolution of Todo transitions from Phase I (single-user, in-memory console application) to Phase II: a modern, secure, multi-user full-stack web application. This constitution establishes immutable governance principles for Phase II development, ensuring all agents, developers, and systems operate under unified goals: secure user isolation, clean code architecture, persistent PostgreSQL storage, and JWT-based authentication.

**Target Audience**: Hackathon judges, developers, and Claude Code agents implementing via Spec-Kit Plus.

**Horizon**: Phase II MVP focuses on 5 core task features (Add, Delete, Update, View, Mark Complete) with full multi-user isolation, followed by Phase III chatbot integration.

---

## Core Principles

### Principle I: Spec-First Development (MANDATORY)

Every feature, bug fix, and architectural decision begins with written specification—never with code. Specifications MUST be reviewed and approved before implementation begins.

**Non-negotiable rules:**
- No code changes without a corresponding spec in `specs/<feature>/spec.md`
- Specs define acceptance criteria, API contracts, data models, and error handling
- All stakeholders (user, agents, reviewers) approve the spec before agents touch code
- Specification changes trigger plan updates; plan changes trigger task regeneration

**Rationale**: Spec-first ensures alignment, prevents wasted effort, enables parallel agent work, and maintains clear audit trail for hackathon evaluation.

---

### Principle II: Multi-User Security by Design (NON-NEGOTIABLE)

Every backend operation enforces user isolation. No task, query, or mutation affects another user's data.

**Non-negotiable rules:**
- All authenticated endpoints MUST extract `user_id` from the JWT token (never from request body or query params)
- All database queries MUST filter by `user_id` in WHERE clauses; violations are security failures
- All tests MUST verify that accessing another user's task returns 403 Forbidden
- Secrets (BETTER_AUTH_SECRET, database credentials) are NEVER hardcoded; use `.env` and runtime injection
- API responses MUST NOT leak user information across tenant boundaries

**Rationale**: Multi-user SaaS demands uncompromising isolation; a single scoping bug exposes all user data.

---

### Principle III: JWT Authentication Bridge (MANDATORY)

Authentication is stateless, decoupled, and uses shared-secret JWT verification between Next.js (via Better Auth) and FastAPI.

**Non-negotiable workflow:**
1. User logs in/signs up via Better Auth on Next.js frontend
2. Better Auth issues a JWT token signed with `BETTER_AUTH_SECRET`
3. Frontend attaches token in `Authorization: Bearer <token>` header on every API request
4. FastAPI middleware verifies signature using the same `BETTER_AUTH_SECRET`
5. Backend extracts `user_id` from verified token and uses it for all data operations
6. Token expiry is managed by Better Auth; backend trusts expiry in JWT claims

**Security benefits:**
- Stateless: No session database required for auth
- Decoupled: Frontend and backend are independent; token is the contract
- Auditable: Every request logs the authenticated user
- Scalable: Multiple backend instances verify the same token

**Rationale**: JWT bridge eliminates session state coupling, supports horizontal scaling, and keeps auth logic in a proven library (Better Auth) rather than custom code.

---

### Principle IV: Clean Code & Modularity (MANDATORY)

All code follows strict style and organization rules. Every module has a single responsibility; every function is testable.

**Non-negotiable rules:**
- **Frontend (TypeScript/React)**: Strict mode enabled, no `any` types, ESLint + Prettier enforced
- **Backend (Python)**: PEP 8 compliance, type hints on all functions, FastAPI dependency injection for modularity
- **Database (SQLModel)**: All tables versioned; schema migrations tracked; no raw SQL
- **Tests**: Unit tests for business logic; integration tests for API contracts; >80% coverage for auth/security code
- Comments ONLY explain "why", never "what"; code must be self-documenting

**Rationale**: Clean code reduces bugs, enables agent-generated code review, and ensures maintainability through Phase III.

---

### Principle V: RESTful API with Explicit Contracts (MANDATORY)

All backend operations expose RESTful endpoints with strict request/response schemas, error taxonomy, and status codes.

**Core endpoints (user isolation enforced):**

| Method | Endpoint | Description | Auth | Response |
|--------|----------|-------------|------|----------|
| GET | `/api/users/{user_id}/tasks` | List all tasks | Yes | `[{id, title, description, completed, created_at}]` |
| POST | `/api/users/{user_id}/tasks` | Create task | Yes | `{id, title, description, completed, created_at}` |
| GET | `/api/users/{user_id}/tasks/{id}` | Get task details | Yes | `{id, title, description, completed, created_at}` |
| PUT | `/api/users/{user_id}/tasks/{id}` | Update task | Yes | `{id, title, description, completed, created_at}` |
| DELETE | `/api/users/{user_id}/tasks/{id}` | Delete task | Yes | `{success: true}` |
| PATCH | `/api/users/{user_id}/tasks/{id}/complete` | Toggle completion | Yes | `{id, completed}` |

**Error taxonomy:**
- `400 Bad Request`: Invalid request body, missing required fields
- `401 Unauthorized`: Missing or invalid JWT token
- `403 Forbidden`: Authenticated user accessing another user's resource
- `404 Not Found`: Task does not exist (or belongs to another user)
- `409 Conflict`: Business logic violation (e.g., duplicate task name)
- `500 Internal Server Error`: Server-side failure (log details; return generic message to client)

**Rationale**: Explicit contracts enable frontend-backend decoupling, simplify debugging, and provide clear boundaries for agent code generation.

---

### Principle VI: Persistent Storage with Neon PostgreSQL (MANDATORY)

All data persists in Neon Serverless PostgreSQL. No in-memory state is preserved across restarts.

**Non-negotiable rules:**
- Database schema is versioned; migrations are tracked in version control
- Every table includes `created_at` and `updated_at` timestamps (UTC)
- No raw SQL; all queries use SQLModel ORM
- Backup/restore procedures documented and tested
- Development environment uses a separate Neon branch or local PostgreSQL for safety

**Schema overview:**

```sql
-- Users table (managed by Better Auth, read-only for backend)
table users {
  id: string (primary key)
  email: string (unique)
  name: string (optional)
  created_at: timestamp
}

-- Tasks table
table tasks {
  id: uuid (primary key)
  user_id: string (foreign key → users.id) -- MANDATORY: enforces multi-user isolation
  title: string (required)
  description: string (optional)
  completed: boolean (default: false)
  created_at: timestamp (UTC)
  updated_at: timestamp (UTC)

  -- Index on (user_id, created_at) for efficient queries
  -- Unique constraint: user_id + title per user (optional; depends on spec)
}
```

**Rationale**: Neon eliminates operational burden (serverless), provides ACID guarantees, and scales automatically for hackathon load.

---

## Technology Stack & Tools

| Layer | Technology/Tool | Version | Purpose |
|-------|-----------------|---------|---------|
| **Frontend** | Next.js (App Router) | 16+ | React framework with built-in server components |
| **Frontend** | TypeScript | 5+ | Type-safe JavaScript |
| **Frontend** | Tailwind CSS | 4+ | Utility-first CSS |
| **Frontend** | Better Auth | Latest | Multi-method auth (email/password, social) |
| **Frontend** | React Query / SWR | Latest | Server state management |
| **Backend** | Python FastAPI | 0.100+ | Async web framework with auto OpenAPI |
| **Backend** | SQLModel | 0.0.14+ | SQLAlchemy + Pydantic ORM |
| **Backend** | Pydantic | 2+ | Data validation |
| **Backend** | python-dotenv | Latest | Environment variable management |
| **Database** | Neon PostgreSQL | Latest | Serverless PostgreSQL |
| **Database** | Alembic | Latest | Database migration tool |
| **Containerization** | Docker | Latest | Container runtime |
| **Containerization** | Docker Compose | Latest | Multi-container orchestration |
| **Spec-Driven Dev** | Spec-Kit Plus | Latest | Specification templates, scripts, CI hooks |
| **Agent Development** | Claude Code | Latest | Autonomous agent for implementation |

---

## Development Workflow

### High-Level Flow (Mandatory)

```
Constitution (this file)
         ↓
Feature Specification (specs/<feature>/spec.md)
         ↓
Architecture Plan (specs/<feature>/plan.md)
         ↓
Actionable Tasks (specs/<feature>/tasks.md)
         ↓
Agent Implementation (frontend + backend + database)
         ↓
Integration Testing (full-stack via docker-compose)
         ↓
Demo Readiness (sample users, tasks, UI walkthrough)
```

### Execution Rules (Agent-Centric)

1. **No Manual Coding**: All development happens via Claude Code agents and skills. Humans write specs; agents implement.
2. **Branching**: Create feature branches per spec (`git checkout -b spec/<feature-name>`). Merge to main only after full integration test passes.
3. **Commit Message Format**: Scope + description + co-author:
   ```
   feat(tasks): implement Add Task endpoint with validation

   - Added POST /api/users/{user_id}/tasks endpoint
   - Validates title length (3-100 chars)
   - Enforces user_id from JWT token
   - Returns 201 Created with task object

   Co-Authored-By: Claude Haiku 4.5 <noreply@anthropic.com>
   ```
4. **Testing Gate**: No code merges without:
   - Unit tests passing (backend: pytest, frontend: vitest)
   - Integration tests passing (end-to-end via docker-compose)
   - Security audit (JWT validation, user isolation verified)
5. **Spec Updates**: If implementation discovers spec gaps, update spec first, then update plan and tasks.

---

## Monorepo Structure

```
phase-_2/
├── .specify/                   # Spec-Kit Plus templates and scripts
│   ├── memory/
│   │   └── constitution.md     # This file (authoritative governance)
│   ├── templates/
│   │   ├── spec-template.md
│   │   ├── plan-template.md
│   │   ├── tasks-template.md
│   │   ├── phr-template.prompt.md
│   │   └── commands/           # Skill definitions
│   └── scripts/
│       ├── bash/
│       │   └── create-phr.sh
│       └── hooks/              # Pre-commit, pre-push hooks
├── specs/                      # Feature specifications
│   ├── tasks-core/
│   │   ├── spec.md            # Feature specification
│   │   ├── plan.md            # Architecture plan
│   │   └── tasks.md           # Actionable tasks
│   └── authentication/
│       ├── spec.md
│       ├── plan.md
│       └── tasks.md
├── frontend/                   # Next.js app
│   ├── src/
│   │   ├── app/               # App Router pages
│   │   ├── components/        # React components
│   │   ├── lib/               # Utilities (auth, API client)
│   │   └── styles/            # Global styles
│   ├── package.json
│   ├── tsconfig.json
│   ├── next.config.js
│   └── CLAUDE.md              # Frontend-specific guidance
├── backend/                    # FastAPI app
│   ├── app/
│   │   ├── main.py            # FastAPI app initialization
│   │   ├── middleware/        # Auth, CORS, etc.
│   │   ├── routes/            # Endpoint handlers
│   │   ├── models/            # SQLModel ORM models
│   │   ├── schemas/           # Pydantic request/response schemas
│   │   └── core/              # Config, dependencies
│   ├── migrations/            # Alembic database migrations
│   ├── tests/                 # Pytest test suite
│   ├── requirements.txt
│   ├── Dockerfile
│   └── CLAUDE.md              # Backend-specific guidance
├── docker-compose.yml         # Multi-container orchestration
├── .gitignore
├── .env.example               # Template for environment variables
├── CLAUDE.md                  # Root guidance (this project's rules)
├── history/                   # Prompt History Records and ADRs
│   ├── prompts/
│   │   ├── constitution/      # PHRs for constitution changes
│   │   ├── <feature-name>/    # Feature-specific PHRs
│   │   └── general/           # General/cross-cutting PHRs
│   └── adr/                   # Architecture Decision Records
└── README.md                  # User-facing project intro

```

---

## Non-Functional Requirements

### Code Quality
- **TypeScript**: Strict mode, no `any`, ESLint rules enforced in CI
- **Python**: PEP 8, type hints, mypy passes
- **Test Coverage**: ≥80% for auth/security code; ≥70% overall
- **Documentation**: Every public function has a docstring; complex logic has inline comments explaining "why"

### Performance
- **API latency**: p95 <200ms for task operations (local dev)
- **Database**: Queries use indexes; n+1 queries forbidden
- **Frontend**: Lighthouse score ≥90 (performance, accessibility, best practices)

### Security
- **Authentication**: JWT expiry enforced; token never expires >24h
- **Authorization**: All endpoints verify user_id from token; 403 Forbidden on cross-user access
- **Secrets**: NEVER hardcoded; loaded from `.env` at runtime
- **HTTPS**: All production endpoints require HTTPS; certificates managed by hosting provider
- **CORS**: Configured explicitly; no wildcard `*` in production

### Observability
- **Logging**: Structured JSON logs (FastAPI); correlate requests by `request_id`
- **Error Handling**: All exceptions caught; user-friendly error messages returned; full stack trace logged server-side
- **Monitoring**: Task count, API latency, auth success/failure rates tracked

### Accessibility
- **Frontend**: WCAG 2.1 AA compliance (keyboard navigation, screen reader support, color contrast)
- **Color**: Never use color alone to convey information

---

## Constraints & Non-Goals

### In Scope (Phase II MVP)
- ✅ User registration and login (email/password via Better Auth)
- ✅ Add, Delete, Update, View, Mark Complete task features
- ✅ Multi-user isolation enforced at API and database layers
- ✅ Responsive web UI (desktop + mobile)
- ✅ Persistent storage (Neon PostgreSQL)
- ✅ Full-stack containerization (docker-compose)

### Out of Scope (Phase II)
- ❌ Social auth integrations (Twitter, GitHub, etc.) — *reserved for Phase II.1*
- ❌ Task sharing, collaboration, or team features — *reserved for Phase III*
- ❌ Chatbot integration — *reserved for Phase III*
- ❌ Advanced analytics, reporting, or data export — *future phases*
- ❌ Mobile native apps (iOS/Android) — *future phases*
- ❌ Offline sync — *future phases*

---

## Governance & Amendment

### Authority
This constitution is the **authoritative source of truth** for Phase II governance. All specifications, plans, tasks, and implementations MUST comply with these principles.

### Amendment Process
1. Propose amendment as a GitHub issue or in team discussion
2. Document rationale (why existing principle insufficient)
3. Draft updated principle or new section
4. Obtain consensus from core team
5. Update constitution.md with new version (bump CONSTITUTION_VERSION)
6. Create an ADR (Architecture Decision Record) documenting the decision
7. Merge to main branch
8. Notify all agents (via .specify updates) of the change

### Version Bumping
- **MAJOR**: Backward-incompatible principle removal or redefinition (e.g., switching from JWT to session-based auth)
- **MINOR**: New principle added, or existing principle significantly expanded
- **PATCH**: Clarifications, wording improvements, typo fixes

### Compliance Review
- **Before Implementation**: Every spec is checked against core principles (esp. Principles II & III)
- **During Code Review**: Reviewers verify user isolation (Principle II), clean code (Principle IV), API contracts (Principle V)
- **After Testing**: Integration tests validate multi-user isolation and JWT flow (Principles II & III)

### Governance Cycle
- Review constitution quarterly or when Phase III begins
- Minor amendments can happen ad-hoc with team approval
- Major amendments require 2+ week notice and full team sign-off

---

## Guidance & Support

### Development Guidance
- **Root**: `CLAUDE.md` in repository root — general project guidelines
- **Frontend**: `frontend/CLAUDE.md` — React, Next.js, Better Auth specifics
- **Backend**: `backend/CLAUDE.md` — FastAPI, SQLModel, database specifics
- **Templates**: `.specify/templates/` — spec, plan, tasks, PHR, ADR templates

### Running Locally
```bash
# Prerequisites: Docker, Docker Compose, Node 18+, Python 3.11+

# Clone and setup
git clone <repo>
cd phase-_2
cp .env.example .env          # Configure Neon credentials
docker-compose up             # Bring up frontend, backend, database

# Frontend available at http://localhost:3000
# Backend API at http://localhost:8000
# Swagger docs at http://localhost:8000/docs
```

### Getting Help
- Repository issues: https://github.com/anthropics/claude-code/issues
- Spec-Kit Plus docs: Embedded in `.specify/` templates
- Claude Code guidance: Run `/help` in Claude Code CLI

---

## Success Criteria (Phase II Complete)

- ✅ All 5 core task features functional via web UI and API
- ✅ Multi-user isolation verified (each user sees only their tasks)
- ✅ JWT authentication flow works end-to-end (login → token → API calls)
- ✅ Persistent storage: tasks survive container restarts
- ✅ docker-compose up works with zero manual config (after `.env` setup)
- ✅ Test suite passes (unit + integration)
- ✅ Codebase generated by Claude Code agents; fully auditable
- ✅ Demo-ready: sample users and tasks pre-populated for presentation

---

**Version**: 2.0.0 | **Ratified**: 2026-01-08 | **Last Amended**: 2026-01-08 | **Author**: Claude Haiku 4.5 (Spec-Driven Development)
