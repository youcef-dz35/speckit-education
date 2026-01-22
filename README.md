# EduAlgeria Platform - Clean Code Standards Architecture

## 🎯 Mission

A comprehensive educational platform for Algerian students focused on clean code architectures, industry best practices, and professional software development standards.

## 📋 Project Status

**Phase 1: Setup** - ✅ IN PROGRESS (95% Complete)
- ✅ Backend scaffold (Express + TypeScript)
- ✅ Frontend scaffold (React + Vite)
- ✅ Database schema (PostgreSQL)
- ✅ Configuration files (ESLint, Prettier, Jest, TypeScript)
- ⏳ Pending: npm install, database initialization, CI/CD pipelines

## 🏗️ Architecture Overview

### Backend (Express + TypeScript)
```
Routes → Middleware → Controllers → Services → Repositories → Models
```

### Frontend (React + TypeScript)
```
Pages → Features → Components → Hooks → Services
```

Both layers follow **Layered Architecture + Dependency Injection** patterns.

## 📁 Project Structure

```
Project1/
├── backend/                           # Node.js/Express backend
│   ├── src/
│   │   ├── app.ts                    # Main Express application
│   │   ├── config/
│   │   │   └── logger.ts             # Winston logger configuration
│   │   └── routes/                   # API endpoint definitions
│   │       ├── standards.routes.ts
│   │       ├── architecture.routes.ts
│   │       ├── design-patterns.routes.ts
│   │       ├── technology.routes.ts
│   │       ├── code-review.routes.ts
│   │       └── testing-strategy.routes.ts
│   ├── tests/                        # Test files (to be created)
│   ├── package.json                  # Dependencies: Express, TypeScript, Jest, etc.
│   ├── tsconfig.json                 # Strict TypeScript configuration
│   ├── .eslintrc.json                # Code quality rules
│   ├── .prettierrc.json              # Code formatting
│   ├── jest.config.js                # Testing configuration (80% coverage)
│   └── .env.example                  # Environment variables template
│
├── frontend/                          # React + Vite frontend
│   ├── src/
│   │   ├── App.tsx                   # Main React component with Router
│   │   ├── main.tsx                  # React entry point
│   │   ├── index.css                 # Global styles
│   │   └── pages/                    # Page components
│   │       ├── StandardsPage.tsx      # Coding standards
│   │       ├── ArchitecturePage.tsx   # Architecture patterns
│   │       ├── DesignPatternsPage.tsx # Design patterns catalog
│   │       ├── CodeReviewPage.tsx     # Code review standards
│   │       └── TechnologyPage.tsx     # Approved tech stack
│   ├── index.html                    # HTML entry point
│   ├── package.json                  # Dependencies: React, Vite, etc.
│   ├── tsconfig.json                 # React + strict TypeScript config
│   ├── vite.config.ts                # Vite configuration
│   ├── .eslintrc.json                # Code quality rules
│   └── .prettierrc.json              # Code formatting
│
├── docs/                              # Documentation
├── specs/
│   └── 001-clean-code-standards/      # Feature specification
│       ├── spec.md                    # User stories & requirements
│       ├── plan.md                    # Technical architecture
│       ├── data-model.md              # Database entities
│       ├── research.md                # Technology decisions
│       ├── quickstart.md              # Developer onboarding
│       ├── tasks.md                   # Implementation tasks (155 total)
│       ├── checklists/
│       │   └── requirements.md        # Feature completion checklist
│       └── contracts/
│           └── standards-api.openapi.yaml  # API specification
│
├── docker-compose.yml                 # PostgreSQL + pgAdmin services
├── init-db.sql                        # Database schema & seed data
├── .gitignore                         # Git ignore rules
└── .github/                           # GitHub Actions (CI/CD)
```

## 🗄️ Database Schema

**7 Core Tables:**
1. **coding_standards** - Language-specific naming/formatting rules
2. **architecture_patterns** - System design patterns (Layered, DI, etc.)
3. **design_patterns** - Reusable solutions (Repository, Factory, etc.)
4. **technology_choices** - Approved technologies with rationale
5. **code_review_criteria** - Checklist items for code reviews
6. **testing_strategies** - Test types and coverage targets
7. **standards_guidelines** - Master standards document with versioning

**Initial Seed Data:**
- 1 Layered Architecture pattern
- 5 Approved technologies (Node.js, Express, React, PostgreSQL, TypeScript)
- 4 Testing strategies (Unit, Integration, Component, E2E)

## 🚀 Quick Start

### Prerequisites
- Node.js 20+ LTS
- npm or yarn
- Docker & Docker Compose
- Git

### Setup Instructions

1. **Start the Database**
   ```bash
   docker-compose up -d
   ```
   - PostgreSQL available at `localhost:5432`
   - pgAdmin available at `http://localhost:5050`
   - Credentials in `docker-compose.yml`

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd frontend
   npm install
   ```

4. **Start Backend Server**
   ```bash
   cd backend
   npm run dev
   ```
   - Server runs on `http://localhost:3000`
   - Health check: `GET http://localhost:3000/health`

5. **Start Frontend Development Server**
   ```bash
   cd frontend
   npm run dev
   ```
   - Frontend runs on `http://localhost:5173`
   - Proxies API requests to `http://localhost:3000`

### Available Routes

**API Endpoints:**
- `GET /health` - Health check
- `GET|POST|PUT|DELETE /api/standards` - Coding standards
- `GET|POST /api/architecture-patterns` - Architecture patterns
- `GET|POST /api/design-patterns` - Design patterns
- `GET|POST /api/technologies` - Technology choices
- `POST /api/technology-evaluations/evaluate` - Evaluate new technology
- `GET /api/code-review-criteria` - Code review criteria
- `POST /api/code-review-checklist` - Create code review
- `GET /api/testing-strategies` - Testing strategies

**Frontend Pages:**
- `/` - Coding Standards
- `/architecture` - Architecture Patterns
- `/design-patterns` - Design Patterns Catalog
- `/code-review` - Code Review Standards
- `/technology` - Approved Technology Stack

## 📊 Code Quality Standards

### TypeScript Configuration
- **Strict Mode**: All strict flags enabled
- **No Implicit Any**: Must explicitly type all variables
- **Strict Null Checks**: Null/undefined must be handled
- **Strict Function Types**: Function parameter types enforced

### ESLint Rules
- **Naming Conventions**: 
  - Types/Classes: `PascalCase`
  - Methods/Variables: `camelCase`
  - Folders: `kebab-case`
- **No Console Logs**: Except warnings and errors
- **No Unused Variables**: Must clean up
- **Explicit Return Types**: All functions must declare return type

### Code Formatting (Prettier)
- Width: 100 characters
- Indent: 2 spaces
- Quotes: Single quotes for TypeScript, double for JSX
- Trailing commas: All
- Semicolons: Yes

### Testing Requirements
- **Minimum Coverage**: 80%
- **Test Types**: Unit, Integration, Component (for React), E2E
- **Test Files**: `*.test.ts`, `*.spec.ts`

## 🔒 Security

- **Helmet.js**: Security headers
- **CORS**: Configurable cross-origin requests
- **Input Validation**: Zod schema validation
- **Environment Variables**: .env file (not committed)
- **HTTPS Ready**: Express configured for production

## 📚 Phase Breakdown

| Phase | Name | Tasks | Status |
|-------|------|-------|--------|
| 1 | Setup | 21 | 🔄 IN PROGRESS |
| 2 | Foundational | 33 | ⏳ Queued |
| 3 | User Story 1 | 14 | ⏳ Queued |
| 4A | User Story 2 | 22 | ⏳ Queued |
| 4B | User Story 3 | 18 | ⏳ Queued |
| 5 | Polish | 25 | ⏳ Queued |

**Total**: 155 implementation tasks

## 🎓 Learning Paths

This platform includes examples and documentation for:
- Clean Architecture patterns (Layered + DI)
- TypeScript best practices
- Node.js/Express application structure
- React component patterns
- Test-driven development (TDD)
- Database design and relationships
- API design with OpenAPI/Swagger
- Code review processes
- Technology evaluation frameworks

## 📝 Contributing

1. Create a feature branch from `main`
2. Follow the naming conventions and ESLint rules
3. Write tests for all new code (80% coverage minimum)
4. Ensure CI/CD checks pass
5. Submit pull request with detailed description

## 🔗 Resources

- [Specification](specs/001-clean-code-standards/spec.md)
- [Technical Plan](specs/001-clean-code-standards/plan.md)
- [Data Model](specs/001-clean-code-standards/data-model.md)
- [API Documentation](specs/001-clean-code-standards/contracts/standards-api.openapi.yaml)
- [Developer Quickstart](specs/001-clean-code-standards/quickstart.md)
- [Implementation Tasks](specs/001-clean-code-standards/tasks.md)

## ✨ Constitution Principles

This platform adheres to **6 core principles**:

1. **Accessibility First** - Free, open, available to all Algerian students
2. **Localized Content** - Adapted for Algerian education context
3. **Quality & Rigor** - Professional standards from day one
4. **Data Privacy** - User data handled securely and transparently
5. **Affordability** - Minimal infrastructure costs
6. **Community-Driven** - Built with educator and student input

## 📄 License

[To be determined - typically MIT or Apache 2.0 for educational projects]

---

**Last Updated**: 2026-01-22  
**Version**: 1.0.0 (Setup Phase)  
**Created for**: EduAlgeria Platform Initiative
