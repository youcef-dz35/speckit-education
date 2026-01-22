# 🚀 Quick Start Reference Guide

## 5-Minute Setup

```bash
# 1. Start Database (Terminal 1)
cd c:\Users\TRETEC\Documents\sandbox\Project1
docker-compose up -d

# 2. Install Backend (Terminal 2)
cd backend
npm install

# 3. Install Frontend (Terminal 3)
cd frontend
npm install

# 4. Start Backend Server (Terminal 2)
npm run dev
# Listens on http://localhost:3000

# 5. Start Frontend Dev Server (Terminal 3)
npm run dev
# Runs on http://localhost:5173
```

## Available Commands

### Backend
```bash
cd backend

npm run dev          # Start dev server with hot reload
npm run build        # Build for production
npm run test         # Run all tests
npm test -- --coverage  # Tests with coverage report
npm run lint         # Check ESLint violations
npm run lint:fix     # Auto-fix ESLint issues
npm run format       # Format code with Prettier
npm run type-check   # Check TypeScript types
```

### Frontend
```bash
cd frontend

npm run dev          # Start Vite dev server (port 5173)
npm run build        # Build production bundle
npm run preview      # Preview production build
npm run test         # Run tests with Vitest
npm run lint         # Check ESLint violations
npm run lint:fix     # Auto-fix ESLint issues
npm run format       # Format code with Prettier
npm run type-check   # Check TypeScript types
```

### Database
```bash
# Start services
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs -f

# Access PostgreSQL
psql -h localhost -U postgres -d edualgeria

# Access pgAdmin
# Open browser: http://localhost:5050
# Email: admin@admin.com
# Password: admin
```

## Project Structure Quick Reference

```
Project1/
├─ backend/              → Express.js + TypeScript backend
│  ├─ src/
│  │  ├─ app.ts         → Main Express app
│  │  ├─ config/        → Configuration (logger, etc.)
│  │  └─ routes/        → API endpoint definitions
│  └─ tests/            → Test files (to be created)
│
├─ frontend/             → React + Vite frontend
│  ├─ src/
│  │  ├─ App.tsx        → Main React component
│  │  ├─ pages/         → Page components
│  │  └─ index.css      → Global styles
│  └─ index.html        → HTML entry point
│
├─ docs/                 → Documentation
│
└─ specs/001-clean-code-standards/
   ├─ spec.md           → Feature specification
   ├─ plan.md           → Technical plan
   ├─ data-model.md     → Database design
   ├─ tasks.md          → 155 implementation tasks
   └─ contracts/        → API specification
```

## Important Files

| File | Purpose |
|------|---------|
| `backend/src/app.ts` | Express app entry point |
| `frontend/src/App.tsx` | React app entry point |
| `backend/src/routes/*` | API endpoints (6 modules) |
| `frontend/src/pages/*` | Page components (5 pages) |
| `init-db.sql` | Database schema |
| `docker-compose.yml` | PostgreSQL + pgAdmin |
| `backend/package.json` | Backend dependencies |
| `frontend/package.json` | Frontend dependencies |

## Testing

```bash
# Backend tests
cd backend
npm test
npm test -- --watch         # Watch mode
npm test -- --coverage      # Coverage report

# Frontend tests
cd frontend
npm test
npm test -- --watch         # Watch mode
npm test -- --coverage      # Coverage report
```

## Code Quality

```bash
# Check code quality (both directories)
npm run lint

# Auto-fix issues
npm run lint:fix

# Format code
npm run format

# Type checking
npm run type-check

# All checks together
npm run lint && npm run format && npm run type-check
```

## API Endpoints Reference

### Standards
- `GET /api/standards` - List all standards
- `POST /api/standards` - Create new standard
- `PUT /api/standards/:id` - Update standard
- `DELETE /api/standards/:id` - Delete standard

### Architecture Patterns
- `GET /api/architecture-patterns` - List patterns
- `POST /api/architecture-patterns` - Create pattern

### Design Patterns
- `GET /api/design-patterns` - List patterns
- `POST /api/design-patterns` - Create pattern

### Technology Choices
- `GET /api/technologies` - List technologies
- `POST /api/technologies` - Create technology
- `POST /api/technology-evaluations/evaluate` - Evaluate new tech

### Code Review
- `GET /api/code-review-criteria` - List criteria
- `POST /api/code-review-checklist` - Create checklist

### Testing Strategies
- `GET /api/testing-strategies` - List strategies

### Health Check
- `GET /health` - API health status

## Frontend Pages

| URL | Page | Content |
|-----|------|---------|
| `/` | Standards | Coding standards display |
| `/architecture` | Architecture | Architecture patterns |
| `/design-patterns` | Patterns | Design patterns catalog |
| `/code-review` | Review | Code review standards |
| `/technology` | Tech | Approved technology stack |

## Environment Variables

Backend environment (`.env` file):
```
PORT=3000
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/edualgeria
LOG_LEVEL=debug
NODE_ENV=development
JWT_SECRET=your-secret-key-here
CORS_ORIGIN=http://localhost:5173
```

## Database Connection

```
Host: localhost
Port: 5432
Database: edualgeria
User: postgres
Password: postgres
```

## PostgreSQL Tables

```sql
-- View all tables
\dt

-- View table schema
\d table_name

-- Available tables:
-- • coding_standards
-- • architecture_patterns
-- • design_patterns
-- • technology_choices
-- • code_review_criteria
-- • testing_strategies
-- • standards_guidelines
```

## Configuration Files

### TypeScript (Both)
- `tsconfig.json` - Strict mode enabled, all strict flags active

### Code Quality (Both)
- `.eslintrc.json` - ESLint with custom rules
- `.prettierrc.json` - Code formatting (100 chars, 2 spaces)

### Testing (Backend)
- `jest.config.js` - 80% coverage threshold

### Build (Frontend)
- `vite.config.ts` - Vite dev server with API proxy

## Troubleshooting

### npm install fails
```bash
# Clear npm cache
npm cache clean --force

# Reinstall
npm install
```

### Port 3000 already in use
```bash
# Change in backend/src/app.ts
const PORT = 3001  // or any available port
```

### Port 5173 already in use
```bash
# Vite will auto-increment to next available port
```

### Database connection fails
```bash
# Verify Docker is running
docker ps

# Check PostgreSQL is running
docker-compose ps

# View logs
docker-compose logs postgres
```

### ESLint violations
```bash
# Auto-fix many issues
npm run lint:fix

# Check remaining issues
npm run lint
```

## Development Workflow

1. **Create feature branch**
   ```bash
   git checkout -b feature/your-feature
   ```

2. **Write code** (ESLint will warn about violations)

3. **Run tests**
   ```bash
   npm test
   ```

4. **Format code**
   ```bash
   npm run format
   npm run lint:fix
   ```

5. **Commit changes** (Husky hooks will run checks)
   ```bash
   git add .
   git commit -m "feat: description"
   ```

6. **Push and create PR**
   ```bash
   git push origin feature/your-feature
   ```

## Useful Links

- **README**: [README.md](README.md) - Project overview
- **Architecture**: [ARCHITECTURE_DIAGRAMS.md](ARCHITECTURE_DIAGRAMS.md) - Visual guides
- **Project Structure**: [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) - Detailed layout
- **Phase Checklist**: [PHASE1_CHECKLIST.md](PHASE1_CHECKLIST.md) - Progress tracking
- **Spec**: [specs/001-clean-code-standards/spec.md](specs/001-clean-code-standards/spec.md) - Feature spec
- **API Docs**: [specs/001-clean-code-standards/contracts/standards-api.openapi.yaml](specs/001-clean-code-standards/contracts/standards-api.openapi.yaml) - OpenAPI spec
- **Tasks**: [specs/001-clean-code-standards/tasks.md](specs/001-clean-code-standards/tasks.md) - 155 tasks

## Code Standards

### Naming Conventions
- **Types/Classes**: `PascalCase` (e.g., `UserService`)
- **Methods/Variables**: `camelCase` (e.g., `getUserData`)
- **Folders**: `kebab-case` (e.g., `user-service`)
- **Constants**: `UPPER_SNAKE_CASE` (e.g., `MAX_RETRY_COUNT`)

### File Structure
- Keep files under 300 lines
- One class/component per file
- Use index.ts to export from directories
- Group related files in folders

### Import Order
1. External packages
2. Relative imports (parent: `../`)
3. Relative imports (same: `./`)

### TypeScript
- No `any` types allowed
- All functions must have return types
- All parameters must be typed
- Use interfaces over types when possible

## Performance Tips

- Run tests before committing
- Use `--coverage` to check coverage
- Monitor ESLint violations - fix early
- Keep backend server running during development
- Frontend HMR should auto-reload on changes
- Database queries should use indexes

## Getting Help

1. **Check logs**: `docker-compose logs -f`
2. **Check types**: `npm run type-check`
3. **Lint check**: `npm run lint`
4. **Read docs**: See ARCHITECTURE_DIAGRAMS.md
5. **Review spec**: See spec.md in specs/001-clean-code-standards/

---

**Last Updated**: 2026-01-22  
**For**: EduAlgeria Platform - Phase 1  
**Status**: Ready for npm install
