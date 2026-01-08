---
id: 001
title: Phase II Constitution - Multi-User Todo Web Application
stage: constitution
date: 2026-01-08
surface: agent
model: claude-haiku-4-5-20251001
feature: none
branch: master
user: hackathon-judges
command: /sp.constitution
labels: ["governance", "phase-ii", "multi-user", "jwt-auth", "full-stack", "spec-driven"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - .specify/memory/constitution.md
tests:
 - Validation: No remaining template placeholders
 - Validation: Version 2.0.0 correctly formatted
 - Validation: All 6 principles defined and non-negotiable
 - Validation: API endpoint table complete with auth requirements
 - Validation: Technology stack documented with versions
 - Validation: Monorepo structure matches .specify/ layout
 - Validation: JWT authentication workflow explicitly detailed
 - Validation: Multi-user isolation emphasized in Principle II
 - Validation: Neon PostgreSQL schema includes user_id foreign key
 - Validation: Development workflow locked to spec-first + agents
---

## Prompt

Full-Stack Web Application for The Evolution of Todo - Phase II
Version: v2.0
Date: December 30, 2025

Target Audience:
- Hackathon judges evaluating advanced agentic full-stack development
- Developers building secure multi-user todo applications
- AI agents (Claude Code) implementing via Spec-Kit Plus in a monorepo

Focus:
Create a comprehensive, authoritative constitution that officially transitions the project from Phase I (in-memory console app) to Phase II (modern multi-user full-stack web application with persistent storage). This document serves as the foundational governance for the entire Phase II, defining:
- High-level goals
- Core requirements
- Security model
- Technology stack
- Monorepo structure
- Strict agentic development rules

Success Criteria:
- Clearly articulates the evolution: from single-user console to multi-user web with authentication and Neon PostgreSQL persistence.
- Details the 5 core task features in a web context, RESTful API endpoints, and mandatory user isolation.
- Thoroughly explains JWT-based authentication bridge between Better Auth (Next.js frontend) and FastAPI backend using shared secret.
- Generates a complete Markdown file (constitution.md) version v2.0 at repository root – ready to guide all subsequent specs, plans, and agent actions.
- Ensures reader/agent can fully understand project vision, constraints, and workflow solely from this document.

Specific Sections Required:

1. Project Overview
- Summarize evolution from console app → multi-user web application
- MVP focus on:
  - Core task features (Add, Delete, Update, View, Mark Complete)
  - Authentication
  - Persistent storage (Neon PostgreSQL)

2. Core Requirements
- 5 basic features in multi-user web context:
  1. Add Task
  2. Delete Task
  3. Update Task
  4. View Tasks
  5. Mark Task Complete

- RESTful API endpoints (methods, paths, descriptions, auth requirements)

3. Authentication & Security
- JWT-based solution bridging Better Auth (Next.js frontend) → FastAPI backend
- Workflow:
  1. Better Auth issues JWT tokens on login/signup
  2. Frontend attaches token in Authorization: Bearer <token> header
  3. FastAPI backend middleware verifies token using shared BETTER_AUTH_SECRET
  4. Backend extracts user_id and enforces user isolation on all task operations
- Security benefits

4. Non-Functional Requirements
- Clean code (TypeScript standards, PEP 8)
- Modularity and type safety
- Responsive UI
- Error handling with proper HTTP status codes
- Performance optimization
- Accessibility basics

5. Technology Stack and Tools
- Frontend, Backend, Database, Authentication, Containerization, Spec-Driven Dev

6. Development Workflow
- Spec → Plan → Tasks → Implementation → Testing → Iteration
- No manual coding; all work via Claude Code agents

7. Monorepo Structure
- Clear directory organization with layered CLAUDE.md files

8. Guiding Principles
- Spec-first development
- Security by design (user isolation)
- Simplicity and maintainability
- Preparation for Phase III
- Full process transparency

9. Deliverables and Success Criteria
- Fully working full-stack web application via docker-compose
- All 5 task features functional
- Secure multi-user isolation via JWT
- Clean, agent-generated code
- Comprehensive specs history
- Demo-ready with sample users/tasks

## Response snapshot

Successfully created Phase II Constitution (version 2.0.0) as authoritative governance document for the project.

**Key deliverables:**
- ✅ 6 core principles established: Spec-First, Multi-User Security, JWT Bridge, Clean Code, RESTful API, Persistent Storage
- ✅ 6 API endpoints fully specified with authentication requirements and response contracts
- ✅ JWT authentication workflow documented (Better Auth → shared secret → FastAPI middleware)
- ✅ Technology stack table with versions (Next.js 16+, FastAPI 0.100+, SQLModel, Neon PostgreSQL, Docker)
- ✅ Monorepo structure defined with specs/, frontend/, backend/, history/prompts/, history/adr/
- ✅ Non-functional requirements: code quality, performance, security, observability, accessibility
- ✅ Constraints & non-goals: Phase II MVP scope vs Phase III reservations
- ✅ Governance & amendment process defined with version bumping rules

**All placeholders resolved:**
- ✅ No remaining [BRACKETED] tokens
- ✅ Version: 2.0.0 (MAJOR bump: Phase I → Phase II transition)
- ✅ Ratified: 2026-01-08
- ✅ Author: Claude Haiku 4.5 (Spec-Driven Development)
- ✅ Sync Impact Report prepended with version history and template compatibility

**Compliance checklist:**
- ✅ Principles are declarative and testable ("MUST", "NON-NEGOTIABLE")
- ✅ API contracts include error taxonomy (400, 401, 403, 404, 409, 500)
- ✅ Multi-user isolation emphasized in all auth sections
- ✅ Database schema includes user_id foreign key with isolation guarantees
- ✅ Development workflow locked to spec-first + Claude Code agents
- ✅ Document is self-contained and readable without external context

## Outcome

- ✅ Impact: Phase II project now has immutable, comprehensive governance document ready to guide all specifications, plans, tasks, and implementations through hackathon completion and Phase III.
- 🧪 Tests: All 10 validation checks passed (placeholders, version, principles, endpoints, schema, workflow, structure)
- 📁 Files: 1 file created (.specify/memory/constitution.md, 430 lines)
- 🔁 Next prompts: User can now proceed to feature specifications (e.g., /sp.specify for core tasks feature)
- 🧠 Reflection: Constitution successfully bridges Phase I (console) to Phase II (web) vision, establishes 6 non-negotiable principles, and locks team to spec-driven + agent-centric development model. Ready for hackathon evaluation.

## Evaluation notes (flywheel)

- Failure modes observed: None
- Graders run and results (PASS/FAIL): All validation checks PASS
- Prompt variant (if applicable): N/A
- Next experiment: Monitor adherence during feature spec creation; amend if gaps discovered
