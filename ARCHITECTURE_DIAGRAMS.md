# EduAlgeria Platform - Architecture Visualization

## System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         EduAlgeria Platform                                 │
│                    Clean Code Standards & Architecture                      │
└─────────────────────────────────────────────────────────────────────────────┘

                              ┌──────────────────┐
                              │   User Browser   │
                              │  (Port 5173)     │
                              └────────┬─────────┘
                                       │
                                       │ HTTP
                                       │
                    ┌──────────────────┴──────────────────┐
                    │                                     │
          ┌─────────▼──────────┐              ┌──────────▼─────────┐
          │                    │              │                    │
          │   FRONTEND        │              │   BACKEND          │
          │  (React + Vite)   │              │ (Express + Node)   │
          │  Port: 5173       │              │  Port: 3000        │
          │                   │              │                    │
          │ ┌───────────────┐ │              │ ┌────────────────┐ │
          │ │ App.tsx       │ │              │ │ app.ts         │ │
          │ │ (Router)      │ │              │ │ (Express)      │ │
          │ │               │ │              │ │                │ │
          │ │ ┌─────────────┴─┐             │ │ ┌─────────────┐ │ │
          │ │ │ Pages:        │             │ │ │ Middleware: │ │ │
          │ │ │ • Standards   │             │ │ │ • Helmet    │ │ │
          │ │ │ • Architecture│             │ │ │ • CORS      │ │ │
          │ │ │ • Patterns    │             │ │ │ • Validation│ │ │
          │ │ │ • CodeReview  │             │ │ │ • Logger    │ │ │
          │ │ │ • Technology  │             │ │ │ • Error Handler
          │ │ └───────────────┘             │ │ └─────────────┘ │ │
          │ │                               │ │                 │ │
          │ │ ┌──────────────┐              │ │ ┌─────────────┐ │ │
          │ │ │ Components:  │              │ │ │ Routes:     │ │ │
          │ │ │ • Cards      │              │ │ │ • Standards │ │ │
          │ │ │ • Navigation │              │ │ │ • Architecture
          │ │ │ • Layout     │              │ │ │ • Patterns  │ │ │
          │ │ └──────────────┘              │ │ │ • Technology│ │ │
          │ │                               │ │ │ • CodeReview│ │ │
          │ │ ┌──────────────┐              │ │ │ • Testing   │ │ │
          │ │ │ State:       │              │ │ │             │ │ │
          │ │ │ • Zustand    │              │ │ └─────────────┘ │ │
          │ │ │ • React Query              │ │                 │ │
          │ │ └──────────────┘              │ │ ┌─────────────┐ │ │
          │ │                               │ │ │ Services:   │ │ │
          │ │ ┌──────────────┐              │ │ │ (To be impl)│ │ │
          │ │ │ Styling:     │              │ │ │ • Business  │ │ │
          │ │ │ • index.css  │              │ │ │   logic     │ │ │
          │ │ │ • Responsive │              │ │ └─────────────┘ │ │
          │ │ │ • Gradient   │              │ │                 │ │
          │ │ └──────────────┘              │ │ ┌─────────────┐ │ │
          │ │                               │ │ │ Repos:      │ │ │
          │ │ ┌──────────────┐              │ │ │ (To be impl)│ │ │
          │ │ │ API Proxy:   │              │ │ │ • Data      │ │ │
          │ │ │ localhost:3000             │ │ │   access    │ │ │
          │ │ └──────────────┘              │ │ └─────────────┘ │ │
          │ │                               │ │                 │ │
          │ └───────────────────────────────┘ │ ┌─────────────┐ │ │
          │                                   │ │ Controllers:│ │ │
          │                                   │ │ (To be impl)│ │ │
          │                                   │ │ • Request   │ │ │
          │                                   │ │   handling  │ │ │
          │                                   │ └─────────────┘ │ │
          │                                   │                 │ │
          │                                   └─────────────────┘ │
          │                                                       │
          └──────────────────────────────────────────────────────┘
                                   │
                                   │ Database
                                   │ Requests
                                   │ (Port 5432)
                                   │
                    ┌──────────────▼──────────────┐
                    │                             │
                    │   PostgreSQL Database       │
                    │   (Port 5432 - Docker)      │
                    │                             │
                    │  Tables:                    │
                    │  • coding_standards         │
                    │  • architecture_patterns    │
                    │  • design_patterns          │
                    │  • technology_choices       │
                    │  • code_review_criteria     │
                    │  • testing_strategies       │
                    │  • standards_guidelines     │
                    │                             │
                    │  Indexes:                   │
                    │  • By language              │
                    │  • By category              │
                    │  • By status                │
                    │  • By type                  │
                    │                             │
                    │  Volume: edualgeria_postgres
                    │  (Persistent storage)       │
                    │                             │
                    └─────────────────────────────┘


                    ┌──────────────────────────┐
                    │   pgAdmin                │
                    │   (Port 5050 - Docker)   │
                    │   Admin UI for DB        │
                    └──────────────────────────┘
```

---

## Layered Architecture - Backend

```
                       ┌─────────────────────┐
                       │   HTTP Request      │
                       │  (Express Router)   │
                       └──────────┬──────────┘
                                  │
                    ┌─────────────▼──────────────┐
                    │    ROUTES Layer            │
                    │  (src/routes/*.ts)         │
                    │                            │
                    │  Responsibility:          │
                    │  • Parse URL paths        │
                    │  • Validate parameters    │
                    │  • Route to handlers      │
                    │                            │
                    │  No business logic here!  │
                    └──────────┬────────────────┘
                               │
                    ┌─────────▼──────────────┐
                    │   CONTROLLERS Layer    │
                    │  (src/controllers/)    │  ← To be created Phase 2
                    │                        │
                    │  Responsibility:       │
                    │  • Process requests    │
                    │  • Orchestrate flow    │
                    │  • Call services       │
                    │  • Format responses    │
                    └──────────┬─────────────┘
                               │
                    ┌─────────▼──────────────┐
                    │    SERVICES Layer      │
                    │  (src/services/)       │  ← To be created Phase 2
                    │                        │
                    │  Responsibility:       │
                    │  • Business logic      │
                    │  • Data validation     │
                    │  • Transformations     │
                    │  • Call repositories   │
                    └──────────┬─────────────┘
                               │
                    ┌─────────▼──────────────┐
                    │   REPOSITORIES Layer   │
                    │  (src/repositories/)   │  ← To be created Phase 2
                    │                        │
                    │  Responsibility:       │
                    │  • Database queries    │
                    │  • CRUD operations     │
                    │  • Query building      │
                    │  • Call models         │
                    └──────────┬─────────────┘
                               │
                    ┌─────────▼──────────────┐
                    │     MODELS Layer       │
                    │  (src/models/)         │  ← To be created Phase 2
                    │                        │
                    │  Responsibility:       │
                    │  • Entity definitions  │
                    │  • Type definitions    │
                    │  • Validation rules    │
                    │  • Relationships       │
                    └──────────┬─────────────┘
                               │
                    ┌─────────▼──────────────┐
                    │    PostgreSQL          │
                    │     Database           │
                    │                        │
                    │  7 Tables              │
                    │  15+ Indexes           │
                    └────────────────────────┘
```

---

## Frontend Component Hierarchy

```
                    ┌──────────────────┐
                    │    App.tsx       │
                    │  (Router)        │
                    └────────┬─────────┘
                             │
              ┌──────────────┼──────────────┐
              │              │              │
    ┌─────────▼────┐ ┌──────▼─────┐ ┌─────▼──────┐
    │ Header       │ │ Main       │ │ Footer     │
    │ (Nav)        │ │ (Routes)   │ │ (Info)     │
    └────────────┬─┘ └──────┬─────┘ └────────────┘
                 │          │
         ┌───────┴──────────┴───────┐
         │                          │
    ┌────▼─────────┐         ┌─────▼──────────┐
    │ Page Outlet  │         │ Navigation     │
    │ (Route Nest) │         │ Links          │
    └────┬─────────┘         └────────────────┘
         │
    ┌────┴────────────────────┬─────────────┬──────────────┬─────────┐
    │                         │             │              │         │
┌───▼────┐  ┌─────────────┐ ┌─▼────────┐ ┌─▼─────────┐ ┌─▼──────┐
│Standards │ │Architecture│ │ Design   │ │CodeReview │ │ Tech   │
│Page      │ │ Page       │ │Patterns  │ │Page       │ │Page    │
│          │ │            │ │Page      │ │           │ │        │
└───┬──────┘ └─────┬───────┘ └─┬────────┘ └─┬─────────┘ └─┬──────┘
    │              │           │           │              │
    └──────┬───────┴───────┬───┴───────┬───┴──────────────┘
           │               │           │
       ┌───▼──────────┐ ┌──▼─────┐ ┌──▼──────────┐
       │ Card         │ │ Layout │ │ Responsive  │
       │ Component    │ │ Helper │ │ Grid        │
       └──────────────┘ └────────┘ └─────────────┘


State Management (Zustand/Jotai):
┌──────────────────────────────┐
│  Global State Store          │
│  (To be configured)          │
│                              │
│  • Standards data            │
│  • Selected standards        │
│  • Filter/Sort state         │
│  • UI state                  │
│  • API loading state         │
└──────────────────────────────┘
```

---

## Data Model Overview

```
┌──────────────────────────────────────────────────────┐
│                 PostgreSQL Database                  │
├──────────────────────────────────────────────────────┤
│                                                      │
│  ┌─ CODING_STANDARDS ─────────────────────────────┐ │
│  │ id: UUID (PK)                                  │ │
│  │ name: string (indexed)                         │ │
│  │ category: string (indexed)                     │ │
│  │ language: string (indexed)                     │ │
│  │ rule: string                                   │ │
│  │ pattern: string                                │ │
│  │ examples: JSONB[]                              │ │
│  │ rationale: string                              │ │
│  │ severity: enum (critical, warning, style)      │ │
│  │ automatable: boolean                           │ │
│  │ version: int                                   │ │
│  │ status: enum (active, deprecated)              │ │
│  │ created_at: timestamp                          │ │
│  │ updated_at: timestamp                          │ │
│  └──────────────────────────────────────────────────┘ │
│                                                      │
│  ┌─ ARCHITECTURE_PATTERNS ────────────────────────┐ │
│  │ id: UUID (PK)                                  │ │
│  │ name: string (indexed)                         │ │
│  │ description: string                            │ │
│  │ layer_definition: JSONB                        │ │
│  │ dependency_rules: JSONB                        │ │
│  │ applicable_to: string[] (indexed)              │ │
│  │ rationale: string                              │ │
│  │ version: int                                   │ │
│  │ status: enum (active, deprecated)              │ │
│  │ created_at: timestamp                          │ │
│  │ updated_at: timestamp                          │ │
│  └──────────────────────────────────────────────────┘ │
│                                                      │
│  ┌─ DESIGN_PATTERNS ──────────────────────────────┐ │
│  │ id: UUID (PK)                                  │ │
│  │ name: string (indexed)                         │ │
│  │ type: string (indexed)                         │ │
│  │ problem: string                                │ │
│  │ solution: string                               │ │
│  │ consequences: string                           │ │
│  │ code_example: string                           │ │
│  │ applicable_languages: string[] (indexed)       │ │
│  │ applicable_layers: string[]                    │ │
│  │ usage_frequency: int                           │ │
│  │ version: int                                   │ │
│  │ status: enum (active, deprecated)              │ │
│  │ created_at: timestamp                          │ │
│  │ updated_at: timestamp                          │ │
│  └──────────────────────────────────────────────────┘ │
│                                                      │
│  ┌─ TECHNOLOGY_CHOICES ──────────────────────────┐ │
│  │ id: UUID (PK)                                  │ │
│  │ name: string (indexed)                         │ │
│  │ category: string (indexed)                     │ │
│  │ version: string                                │ │
│  │ purpose: string                                │ │
│  │ evaluation_score: numeric                      │ │
│  │ rationale: string                              │ │
│  │ usage_guidelines: string                       │ │
│  │ deprecation_status: enum (indexed)             │ │
│  │ support_until: date                            │ │
│  │ created_at: timestamp                          │ │
│  │ updated_at: timestamp                          │ │
│  └──────────────────────────────────────────────────┘ │
│                                                      │
│  ┌─ CODE_REVIEW_CRITERIA ─────────────────────────┐ │
│  │ id: UUID (PK)                                  │ │
│  │ checklist_item_id: string                      │ │
│  │ category: string (indexed)                     │ │
│  │ title: string                                  │ │
│  │ description: string                            │ │
│  │ applicable_to: string[] (indexed)              │ │
│  │ failure_criteria: string                       │ │
│  │ pass_criteria: string                          │ │
│  │ priority: enum (high, medium, low) (indexed)   │ │
│  │ automatable: boolean                           │ │
│  │ tool_name: string                              │ │
│  │ estimated_review_time: int (minutes)           │ │
│  │ version: int                                   │ │
│  │ created_at: timestamp                          │ │
│  │ updated_at: timestamp                          │ │
│  └──────────────────────────────────────────────────┘ │
│                                                      │
│  ┌─ TESTING_STRATEGIES ──────────────────────────┐ │
│  │ id: UUID (PK)                                  │ │
│  │ test_type: string (indexed)                    │ │
│  │ language: string (indexed)                     │ │
│  │ tool: string                                   │ │
│  │ tool_version: string                           │ │
│  │ coverage_target: numeric (80-100%) (indexed)   │ │
│  │ coverage_minimum: numeric (50-80%)             │ │
│  │ description: string                            │ │
│  │ guidelines: string                             │ │
│  │ estimated_coverage_time: int (minutes)         │ │
│  │ version: int                                   │ │
│  │ status: enum (active, deprecated)              │ │
│  │ created_at: timestamp                          │ │
│  │ updated_at: timestamp                          │ │
│  └──────────────────────────────────────────────────┘ │
│                                                      │
│  ┌─ STANDARDS_GUIDELINES ─────────────────────────┐ │
│  │ id: UUID (PK)                                  │ │
│  │ title: string                                  │ │
│  │ content: string (JSONB - versioned)            │ │
│  │ principles: JSONB[]                            │ │
│  │ amendments: JSONB[] (history)                  │ │
│  │ version: int                                   │ │
│  │ status: enum (draft, published, archived)      │ │
│  │ effective_date: date                           │ │
│  │ created_at: timestamp                          │ │
│  │ updated_at: timestamp                          │ │
│  └──────────────────────────────────────────────────┘ │
│                                                      │
└──────────────────────────────────────────────────────┘
```

---

## Development Workflow

```
┌─────────────────────────────────────────────────────┐
│          Development Workflow Pipeline              │
└─────────────────────────────────────────────────────┘

Developer writes code
    │
    ▼
┌─────────────────────────────────────────────────────┐
│         Pre-commit Hooks (Husky)                   │
│  (To be set up in Phase 1 completion)              │
│                                                     │
│  ✓ Run ESLint                                       │
│  ✓ Run Prettier                                     │
│  ✓ Run TypeScript type-check                        │
│  ✓ Run unit tests                                   │
└──────────────────┬──────────────────────────────────┘
                   │
           ┌───────┴────────┐
           │                │
      ✓ PASS          ✗ FAIL
           │                │
           ▼                ▼
      Commit OK     Fix errors, retry
                           │
                           └──► Re-run checks
                                    │
                                    └──► If pass, commit


After Commit:
    │
    ▼
┌─────────────────────────────────────────────────────┐
│      GitHub Actions CI/CD Pipeline                 │
│  (To be set up in Phase 1 completion)              │
│                                                     │
│  ✓ Run all tests (Jest, Vitest)                     │
│  ✓ Generate coverage report                         │
│  ✓ Run ESLint across entire project                │
│  ✓ Build verification (npm run build)              │
│  ✓ Security scanning                                │
└──────────────────┬──────────────────────────────────┘
                   │
           ┌───────┴────────┐
           │                │
      ✓ PASS          ✗ FAIL
           │                │
           ▼                ▼
    PR can be    Cannot merge PR
    merged       (Requires fixes)
```

---

## Technology Stack Dependency Graph

```
                       ┌──────────────────┐
                       │  JavaScript ES2020 │
                       │   (Language)       │
                       └──────────┬─────────┘
                                  │
                    ┌─────────────┴──────────────┐
                    │                            │
        ┌───────────▼────────────┐  ┌──────────▼─────────┐
        │    TypeScript 5.3+     │  │   Node.js 20+ LTS  │
        │  (Type Safety)         │  │   (Runtime)        │
        └───────────┬────────────┘  └──────────┬─────────┘
                    │                          │
        ┌───────────┴──────────┐               │
        │                      │               │
  ┌─────▼──────┐       ┌──────▼────┐   ┌─────▼──────┐
  │ React 18+  │       │ Express    │   │ PostgreSQL │
  │ (UI)       │       │ 4.18+      │   │ 15+        │
  │            │       │ (Server)   │   │ (Database) │
  └─────┬──────┘       └──────┬─────┘   └────────────┘
        │                     │
        │        ┌────────────┴──────────┐
        │        │                       │
  ┌─────▼────────▼─────┐  ┌────────┬──────────┐
  │ Router + Hooks     │  │ Helmet │ Zod      │
  │ Query + State      │  │ CORS   │ Winston  │
  │ Testing Library    │  │ UUID   │ Supertest│
  └────────────────────┘  └────────┴──────────┘
        │                       │
        │    ESLint 8+  ──────┬─┤
        │                     │
        ├─────────────────────┤
        │                     │
  ┌─────▼──────┐  ┌──────────▼──┐  ┌──────────┐
  │  Prettier  │  │  Jest 29+    │  │  Vitest  │
  │  (Format)  │  │  (Test)      │  │  (Test)  │
  └────────────┘  └──────────────┘  └──────────┘
```

---

This architecture provides:
✅ Scalability - Layered design allows growth
✅ Maintainability - Clear separation of concerns
✅ Testability - Each layer can be tested independently
✅ Security - Multiple layers of validation
✅ Performance - Optimized database queries
✅ Developer Experience - Type safety and tooling
✅ Code Quality - Enforced standards and conventions
