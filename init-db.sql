-- EduAlgeria Standards Framework Database Schema

-- Create tables for standards management

CREATE TABLE IF NOT EXISTS coding_standards (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL UNIQUE,
    category VARCHAR(50) NOT NULL,
    language VARCHAR(50) NOT NULL,
    rule TEXT NOT NULL,
    pattern TEXT,
    examples JSONB,
    rationale TEXT NOT NULL,
    severity VARCHAR(20) NOT NULL,
    automatically_enforceable BOOLEAN NOT NULL DEFAULT false,
    version VARCHAR(20) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS architecture_patterns (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL UNIQUE,
    description TEXT NOT NULL,
    diagram_url VARCHAR(500),
    layer_definition JSONB NOT NULL,
    dependency_rules JSONB NOT NULL,
    applicable_to TEXT[] NOT NULL,
    rationale TEXT NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'active',
    version VARCHAR(20) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS design_patterns (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL UNIQUE,
    type VARCHAR(50) NOT NULL,
    problem TEXT NOT NULL,
    solution TEXT NOT NULL,
    consequences TEXT NOT NULL,
    code_example TEXT NOT NULL,
    applicable_languages TEXT[] NOT NULL,
    applicable_layers TEXT[] NOT NULL,
    usage_frequency VARCHAR(50) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'active',
    version VARCHAR(20) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS technology_choices (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    category VARCHAR(50) NOT NULL,
    version VARCHAR(50) NOT NULL,
    purpose TEXT NOT NULL,
    evaluation_score INTEGER,
    rationale TEXT NOT NULL,
    usage_guidelines TEXT NOT NULL,
    deprecation_status VARCHAR(50) NOT NULL DEFAULT 'current',
    support_until DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(name, version)
);

CREATE TABLE IF NOT EXISTS code_review_criteria (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    checklist_item_id VARCHAR(50) NOT NULL UNIQUE,
    category VARCHAR(50) NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    applicable_to TEXT[] NOT NULL,
    failure_criteria TEXT NOT NULL,
    pass_criteria TEXT NOT NULL,
    priority VARCHAR(20) NOT NULL,
    automatable BOOLEAN NOT NULL DEFAULT false,
    tool_name VARCHAR(100),
    estimated_review_time INTEGER,
    version VARCHAR(20) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS testing_strategies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    test_type VARCHAR(50) NOT NULL,
    language VARCHAR(50) NOT NULL,
    tool VARCHAR(100) NOT NULL,
    tool_version VARCHAR(50),
    coverage_target INTEGER,
    coverage_minimum INTEGER,
    description TEXT NOT NULL,
    guidelines TEXT NOT NULL,
    estimated_coverage_time INTEGER,
    version VARCHAR(20) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for fast lookups
CREATE INDEX idx_coding_standards_language ON coding_standards(language);
CREATE INDEX idx_coding_standards_category ON coding_standards(category);
CREATE INDEX idx_coding_standards_status ON coding_standards(status);
CREATE INDEX idx_technology_choices_category ON technology_choices(category);
CREATE INDEX idx_technology_choices_status ON technology_choices(deprecation_status);
CREATE INDEX idx_code_review_criteria_category ON code_review_criteria(category);
CREATE INDEX idx_design_patterns_type ON design_patterns(type);

-- Seed initial data
INSERT INTO architecture_patterns (name, description, layer_definition, dependency_rules, applicable_to, rationale, status, version)
VALUES (
    'Layered Architecture + Dependency Injection',
    'Clear separation of concerns with unidirectional dependency flow from presentation to persistence',
    '{"backend": [{"layer": "Routes", "responsibility": "HTTP entry points"}, {"layer": "Controllers", "responsibility": "Request handling"}, {"layer": "Services", "responsibility": "Business logic"}, {"layer": "Repositories", "responsibility": "Data access"}, {"layer": "Models", "responsibility": "Domain entities"}], "frontend": [{"layer": "Pages", "responsibility": "Route-level containers"}, {"layer": "Features", "responsibility": "Domain features"}, {"layer": "Components", "responsibility": "Reusable UI"}, {"layer": "Hooks", "responsibility": "Shared logic"}, {"layer": "Services", "responsibility": "External communication"}]}'::jsonb,
    '{"backend": "Routes→Controllers→Services→Repositories→Models (one-way only)", "frontend": "Pages→Features→Components→Hooks→Services (one-way only)"}'::jsonb,
    ARRAY['backend', 'frontend', 'both'],
    'Enables clean code through explicit separation, facilitates testing, makes codebase easier to learn and extend',
    'active',
    '1.0.0'
);

INSERT INTO technology_choices (name, category, version, purpose, evaluation_score, rationale, usage_guidelines, deprecation_status)
VALUES 
    ('Node.js', 'runtime', '20+', 'Server-side JavaScript runtime for backend services', 95, 'Largest JavaScript ecosystem; TypeScript support excellent; good for teaching clean code', 'Always use TypeScript; target Node.js 20+ LTS; use async/await for concurrency', 'current'),
    ('Express.js', 'framework', '4.18+', 'HTTP routing and middleware for backend APIs', 90, 'Lightweight, extensible, allows teaching clean code without bloated framework opinions', 'Use layered architecture; separate concerns across routes, controllers, services', 'current'),
    ('React', 'framework', '18+', 'Frontend UI library for building user interfaces', 92, 'Largest ecosystem; excellent TypeScript support; natural separation of concerns via hooks', 'Use functional components; avoid business logic in render; use custom hooks for shared logic', 'current'),
    ('PostgreSQL', 'database', '15+', 'Relational database for persistent data storage', 88, 'Strong ACID compliance; excellent TypeScript ORM support; mature and reliable', 'Use migrations; parameterized queries to prevent injection; consider encryption at rest', 'current'),
    ('TypeScript', 'language', '5.3+', 'Type-safe language that compiles to JavaScript', 95, 'Enforces strong typing and interfaces; excellent for teaching clean code principles', 'Enable strict mode; avoid any types; define explicit interfaces for all public APIs', 'current');

INSERT INTO testing_strategies (test_type, language, tool, tool_version, coverage_target, coverage_minimum, description, guidelines, estimated_coverage_time, version)
VALUES
    ('unit', 'TypeScript', 'Jest', '29.7.0', 85, 70, 'Test individual functions and methods in isolation with mocked dependencies', 'Test behavior not implementation; avoid testing framework internals; use descriptive test names', 40, '1.0.0'),
    ('integration', 'TypeScript', 'Jest + Supertest', '29.7.0', 75, 60, 'Test how layers work together (especially API endpoints)', 'Mock external services; test with real database for endpoint tests; verify error handling', 30, '1.0.0'),
    ('component', 'TypeScript', 'Vitest + React Testing Library', '1.0.0', 80, 70, 'Test React components in isolation with mocked API calls', 'Test user interactions not implementation; avoid testing hooks directly; query by accessible selectors', 25, '1.0.0'),
    ('e2e', 'TypeScript', 'Playwright or Cypress', '1.0.0', 60, 40, 'Test complete user journeys end-to-end', 'Test critical user paths; use real backend; may be slow so focus on high-value scenarios', 5, '1.0.0');
