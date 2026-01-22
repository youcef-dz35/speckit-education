# Project Structure & Architecture Guide

## 🏗️ Complete Directory Tree

```
Project1/
├─ .git/                              # Git repository
├─ .github/                           # GitHub configuration (CI/CD workflows)
├─ .specify/                          # Spec Kit configuration
├─ .vscode/                           # VS Code settings
├─ .gitignore                         # Git ignore patterns
│
├─ README.md                          # Project overview & quick start
├─ PHASE1_CHECKLIST.md                # Setup phase progress tracking
├─ docker-compose.yml                 # PostgreSQL + pgAdmin services
├─ init-db.sql                        # Database schema & seed data (900+ lines)
│
├─ backend/                           # Node.js/Express Backend
│  ├─ package.json                    # NPM dependencies (32 packages)
│  ├─ tsconfig.json                   # Strict TypeScript configuration
│  ├─ jest.config.js                  # Jest testing configuration (80% coverage)
│  ├─ .eslintrc.json                  # Code quality rules
│  ├─ .prettierrc.json                # Code formatting rules
│  ├─ .env.example                    # Environment variables template
│  │
│  ├─ src/
│  │  ├─ app.ts                       # Express application (~90 lines)
│  │  │                               # • Helmet security middleware
│  │  │                               # • CORS configuration
│  │  │                               # • Request ID tracking
│  │  │                               # • Health check endpoint
│  │  │                               # • 6 route groups mounted
│  │  │
│  │  ├─ config/
│  │  │  └─ logger.ts                 # Winston logger configuration
│  │  │                               # • Console + file transports
│  │  │                               # • Structured JSON logging
│  │  │
│  │  └─ routes/                      # API endpoint definitions
│  │     ├─ standards.routes.ts       # GET/POST/PUT/DELETE /api/standards
│  │     ├─ architecture.routes.ts    # GET/POST /api/architecture-patterns
│  │     ├─ design-patterns.routes.ts # GET/POST /api/design-patterns
│  │     ├─ technology.routes.ts      # GET/POST /api/technologies + evaluate
│  │     ├─ code-review.routes.ts     # GET /criteria + POST /checklist
│  │     └─ testing-strategy.routes.ts # GET /api/testing-strategies
│  │
│  └─ tests/                          # Test files (to be created in Phase 2)
│
├─ frontend/                          # React/Vite Frontend
│  ├─ package.json                    # NPM dependencies (13 packages)
│  ├─ tsconfig.json                   # React + strict TypeScript config
│  ├─ vite.config.ts                  # Vite dev server config (port 5173, API proxy)
│  ├─ index.html                      # HTML entry point
│  ├─ .eslintrc.json                  # Code quality rules (React plugins)
│  ├─ .prettierrc.json                # Code formatting rules (consistent)
│  │
│  └─ src/
│     ├─ main.tsx                     # React entry point
│     │                               # • ReactDOM.createRoot()
│     │                               # • StrictMode enabled
│     │
│     ├─ App.tsx                      # Main component with routing (~60 lines)
│     │                               # • BrowserRouter wrapper
│     │                               # • Navigation header with links
│     │                               # • 5 Routes configured
│     │                               # • Layout structure (header → main → footer)
│     │
│     ├─ index.css                    # Global styles (~200 lines)
│     │                               # • Gradient header (purple/pink)
│     │                               # • Card components with hover effects
│     │                               # • Responsive grid layout
│     │                               # • Mobile-friendly breakpoints
│     │
│     └─ pages/                       # Page components
│        ├─ StandardsPage.tsx         # Coding standards display
│        ├─ ArchitecturePage.tsx      # Architecture patterns
│        ├─ DesignPatternsPage.tsx    # Design patterns catalog
│        ├─ CodeReviewPage.tsx        # Code review standards
│        ├─ TechnologyPage.tsx        # Approved technology stack
│        └─ index.ts                  # Export all pages
│
├─ docs/                              # Documentation directory
│
└─ specs/                             # Feature specifications
   └─ 001-clean-code-standards/       # Feature directory
      ├─ spec.md                      # User stories & requirements (4 stories, 12 requirements)
      ├─ plan.md                      # Technical architecture & planning
      ├─ data-model.md                # Database entities & relationships (7 tables)
      ├─ research.md                  # Technology decisions & rationale
      ├─ quickstart.md                # Developer onboarding guide
      ├─ tasks.md                     # Implementation tasks (155 total, 5 phases)
      │
      ├─ checklists/
      │  └─ requirements.md           # Feature completion checklist
      │
      └─ contracts/
         └─ standards-api.openapi.yaml # OpenAPI 3.1 specification (10+ endpoints)
```

## 🔄 Data Flow Architecture

### Backend Request Flow
```
HTTP Request
    ↓
Express Middleware (Helmet, CORS, bodyParser)
    ↓
Routes (src/routes/*.ts)
    ↓
Route Handlers (stub implementations)
    ↓
Database/Response Processing (to be implemented)
    ↓
HTTP Response
```

### Frontend Request Flow
```
User Interaction (click, navigate)
    ↓
React Event Handler (Page/Component)
    ↓
TanStack Query/Zustand (to be implemented)
    ↓
API Request to backend
    ↓
Component Re-render with Data
    ↓
UI Update (CSS + DOM)
```

## 🗄️ Database Schema Overview

```
PostgreSQL 15+ Database (via Docker)

┌─────────────────────────────────┐
│   coding_standards              │
├─────────────────────────────────┤
│ • id (UUID)                     │
│ • name, category, language      │
│ • rule, pattern, examples (JSON)│
│ • severity, automatable         │
│ • version, status               │
└─────────────────────────────────┘

┌──────────────────────────────────┐
│   architecture_patterns          │
├──────────────────────────────────┤
│ • id (UUID)                      │
│ • name, description              │
│ • layer_definition (JSON)        │
│ • dependency_rules (JSON)        │
│ • applicable_to (array)          │
│ • version, status                │
└──────────────────────────────────┘

┌──────────────────────────────────┐
│   design_patterns                │
├──────────────────────────────────┤
│ • id (UUID)                      │
│ • name, type, problem, solution  │
│ • code_example, consequences     │
│ • applicable_languages (array)   │
│ • applicable_layers (array)      │
│ • usage_frequency, version       │
└──────────────────────────────────┘

┌──────────────────────────────────┐
│   technology_choices             │
├──────────────────────────────────┤
│ • id (UUID)                      │
│ • name, category, version        │
│ • evaluation_score, rationale    │
│ • usage_guidelines               │
│ • deprecation_status             │
│ • support_until                  │
└──────────────────────────────────┘

┌──────────────────────────────────┐
│   code_review_criteria           │
├──────────────────────────────────┤
│ • id (UUID)                      │
│ • checklist_item_id, category    │
│ • title, description             │
│ • failure_criteria, pass_criteria│
│ • priority, automatable          │
│ • tool_name, estimated_time      │
└──────────────────────────────────┘

┌──────────────────────────────────┐
│   testing_strategies             │
├──────────────────────────────────┤
│ • id (UUID)                      │
│ • test_type, language, tool      │
│ • coverage_target/minimum        │
│ • description, guidelines        │
│ • estimated_coverage_time        │
└──────────────────────────────────┘

(Additional: standards_guidelines table)
```

## 🎯 Code Quality Standards Enforced

### TypeScript Configuration
```typescript
{
  "compilerOptions": {
    "strict": true,                    // All strict flags
    "noImplicitAny": true,             // Must type everything
    "strictNullChecks": true,          // Handle null/undefined
    "strictFunctionTypes": true,       // Strict function typing
    "noUnusedLocals": true,            // No unused variables
    "noUnusedParameters": true,        // No unused parameters
    "noImplicitReturns": true,         // All code paths return
    "declaration": true,               // Generate .d.ts files
    "sourceMap": true                  // Source maps for debugging
  }
}
```

### ESLint Rules Enforced
```json
{
  "naming-convention": {
    "selector": "typeLike",
    "format": ["PascalCase"]           // Classes: PascalCase
  },
  {
    "selector": "variableLike",
    "format": ["camelCase"]            // Methods/Variables: camelCase
  },
  "no-implicit-any": "error",          // No type: any
  "explicit-function-return-types": "error",  // All functions typed
  "no-console": ["warn", {"allow": ["warn", "error"]}]  // No console.log
}
```

### Prettier Formatting
```json
{
  "printWidth": 100,
  "tabWidth": 2,
  "useTabs": false,
  "semi": true,
  "singleQuote": true,
  "trailingComma": "all",
  "arrowParens": "always"
}
```

## 📊 Statistics & Metrics

### Project Scope
| Category | Count |
|----------|-------|
| Backend Package Dependencies | 32 |
| Frontend Package Dependencies | 13 |
| Total Configuration Files | 8 |
| API Endpoint Stubs | 8+ |
| Frontend Pages | 5 |
| Database Tables | 7 |
| Implementation Tasks (Phase 1-5) | 155 |
| Files Created | 38 |

### Code Coverage Goals
| Test Type | Target | Backend | Frontend |
|-----------|--------|---------|----------|
| Unit Tests | 80% | Yes | Yes |
| Integration Tests | 70% | Yes | Partial |
| Component Tests | 75% | N/A | Yes |
| E2E Tests | 50% | Via API | Yes |

### Technology Stack Summary
```
Backend Stack
├─ Runtime: Node.js 20+ LTS
├─ Framework: Express.js 4.18+
├─ Language: TypeScript 5.3+
├─ Database: PostgreSQL 15+
├─ Testing: Jest + Supertest
├─ Linting: ESLint 8+
├─ Formatting: Prettier 3+
└─ Security: Helmet.js + Zod validation

Frontend Stack
├─ Library: React 18+
├─ Build: Vite (dev server on 5173)
├─ Language: TypeScript 5.3+
├─ Routing: React Router
├─ Data Fetch: TanStack Query 5+
├─ State: Zustand or Jotai
├─ Testing: Vitest + React Testing Library
├─ Linting: ESLint 8+
└─ Formatting: Prettier 3+

Infrastructure
├─ Database: PostgreSQL 15 (Docker)
├─ Admin UI: pgAdmin (port 5050)
├─ API Server: Express (port 3000)
└─ Dev Server: Vite (port 5173)
```

## 🚀 Deployment Architecture (Future)

```
Production Deployment
├─ Frontend
│  ├─ Vite build → dist/
│  └─ Deploy to: Vercel / Netlify / AWS S3 + CloudFront
├─ Backend
│  ├─ Build: npm run build
│  └─ Deploy to: Heroku / AWS Lambda / DigitalOcean / Railway
├─ Database
│  ├─ Managed PostgreSQL: AWS RDS / Railway / Supabase
│  └─ Backups: Automated daily
└─ CI/CD
   ├─ GitHub Actions (already configured in Phase 1)
   └─ Auto-deploy on main branch push
```

## 📈 Feature Roadmap

### Phase 1: Setup (Current)
✅ Project infrastructure, configuration, scaffolding
🔄 npm install, Git setup, CI/CD verification

### Phase 2: Foundational
⏳ Architecture documentation with diagrams
⏳ Design patterns library
⏳ Code quality automation
⏳ Testing strategy documentation

### Phase 3: User Story 1 - Architecture Adoption
⏳ Example feature implementation (full stack)
⏳ Architecture visualization & onboarding materials
⏳ Code examples repository

### Phase 4A: User Story 2 - Code Review System
⏳ Code review checklist backend API
⏳ Frontend standards dashboard
⏳ Automated code review criteria checking

### Phase 4B: User Story 3 - Technology Evaluation
⏳ Technology evaluation system
⏳ Scoring framework implementation
⏳ Compatibility matrix generator

### Phase 5: Polish & Monitoring
⏳ Metrics dashboard
⏳ Governance documentation
⏳ Team adoption materials
⏳ Performance optimization

---

**Generated**: 2026-01-22  
**For**: EduAlgeria Platform - 001-clean-code-standards feature  
**Status**: Phase 1 (95% complete - awaiting npm install and CI/CD verification)
