# Data Model: Clean Code Architecture & Standards Framework

**Date**: 2026-01-22  
**Feature**: [001-clean-code-standards](spec.md)  
**Phase**: 1 - Design

---

## Overview

This document defines the data entities and relationships for the Clean Code Architecture & Standards Framework system. These entities will be persisted in PostgreSQL and exposed via REST APIs.

---

## Entity: ArchitecturePattern

Defines the overall system design approach.

### Fields

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | UUID | PK | Unique identifier |
| name | String | NOT NULL, Unique | e.g., "Layered Architecture" |
| description | String | NOT NULL | Detailed explanation of the pattern |
| diagramUrl | String | Optional | URL to visual diagram |
| layerDefinition | JSON | NOT NULL | Defines each layer and boundaries |
| dependencyRules | JSON | NOT NULL | Which layers can depend on which |
| exampleCodeUrl | String | Optional | Link to example implementation |
| applicableTo | Enum[] | NOT NULL | ["backend", "frontend", "both"] |
| rationale | String | NOT NULL | Why this pattern was chosen |
| createdAt | DateTime | NOT NULL, Auto | Timestamp |
| updatedAt | DateTime | NOT NULL, Auto | Timestamp |
| version | String | NOT NULL | Semantic version (e.g., "1.0.0") |
| status | Enum | NOT NULL | ["draft", "active", "deprecated"] |

### Example Data

```json
{
  "id": "arp-001",
  "name": "Layered Architecture + Dependency Injection",
  "description": "Clear separation of concerns with unidirectional dependency flow from presentation to persistence",
  "diagramUrl": "/docs/architecture/layered.png",
  "layerDefinition": {
    "backend": [
      { "layer": "Routes", "responsibility": "HTTP entry points" },
      { "layer": "Controllers", "responsibility": "Request handling" },
      { "layer": "Services", "responsibility": "Business logic" },
      { "layer": "Repositories", "responsibility": "Data access" },
      { "layer": "Models", "responsibility": "Domain entities" }
    ],
    "frontend": [
      { "layer": "Pages", "responsibility": "Route-level containers" },
      { "layer": "Features", "responsibility": "Domain features" },
      { "layer": "Components", "responsibility": "Reusable UI" },
      { "layer": "Hooks", "responsibility": "Shared logic" },
      { "layer": "Services", "responsibility": "External communication" }
    ]
  },
  "dependencyRules": {
    "backend": "Routes→Controllers→Services→Repositories→Models (one-way only)",
    "frontend": "Pages→Features→Components→Hooks→Services (one-way only)"
  },
  "applicableTo": ["backend", "frontend", "both"],
  "rationale": "Enables clean code through explicit separation, facilitates testing, makes codebase easier to learn and extend",
  "status": "active",
  "version": "1.0.0"
}
```

---

## Entity: CodingStandard

Defines naming conventions, code organization, and formatting rules.

### Fields

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | UUID | PK | Unique identifier |
| name | String | NOT NULL | e.g., "TypeScript Class Naming" |
| category | Enum | NOT NULL | ["naming", "organization", "formatting", "style"] |
| language | String | NOT NULL | e.g., "TypeScript", "JavaScript", "React" |
| rule | String | NOT NULL | The specific rule (e.g., "PascalCase for class names") |
| pattern | String | Optional | Regex or pattern for validation |
| examples | JSON | NOT NULL | Good and bad examples |
| rationale | String | NOT NULL | Why this standard exists |
| severity | Enum | NOT NULL | ["error", "warning", "info"] |
| automaticallyEnforceable | Boolean | NOT NULL | Can linting tools catch this? |
| toolConfiguration | JSON | Optional | ESLint/Prettier rules needed |
| applicableModules | String[] | Optional | Specific module paths if rule not universal |
| createdAt | DateTime | NOT NULL, Auto | Timestamp |
| version | String | NOT NULL | Semantic version |
| status | Enum | NOT NULL | ["draft", "active", "deprecated"] |

### Example Data

```json
{
  "id": "cs-001",
  "name": "Class Naming Convention",
  "category": "naming",
  "language": "TypeScript",
  "rule": "Classes MUST use PascalCase and be singular nouns",
  "pattern": "^[A-Z][a-zA-Z]*$",
  "examples": {
    "good": ["UserRepository", "AuthService", "StudentModel"],
    "bad": ["user_repository", "auth_service", "Users", "authservice"]
  },
  "rationale": "PascalCase is a TypeScript convention; singular nouns prevent confusion with instances",
  "severity": "error",
  "automaticallyEnforceable": true,
  "toolConfiguration": {
    "eslint": "@typescript-eslint/naming-convention"
  },
  "status": "active",
  "version": "1.0.0"
}
```

---

## Entity: DesignPattern

Documents reusable solutions for common architectural problems.

### Fields

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | UUID | PK | Unique identifier |
| name | String | NOT NULL | e.g., "Repository Pattern" |
| type | Enum | NOT NULL | ["creational", "structural", "behavioral"] |
| problem | String | NOT NULL | What problem does this solve? |
| solution | String | NOT NULL | How does it solve the problem? |
| consequences | String | NOT NULL | Trade-offs and implications |
| codeExample | String | NOT NULL | Actual code example (with file path) |
| applicableLanguages | String[] | NOT NULL | ["TypeScript", "JavaScript", etc.] |
| applicableLayers | String[] | NOT NULL | Where in architecture does it apply |
| relatedPatterns | UUID[] | Optional | Links to related patterns |
| usageFrequency | Enum | NOT NULL | ["frequently", "sometimes", "rarely"] |
| whenToUse | String | NOT NULL | Specific circumstances |
| whenNotToUse | String | NOT NULL | Anti-patterns; when NOT to use |
| createdAt | DateTime | NOT NULL, Auto | Timestamp |
| version | String | NOT NULL | Semantic version |
| status | Enum | NOT NULL | ["draft", "active", "deprecated"] |

### Example Data

```json
{
  "id": "dp-001",
  "name": "Repository Pattern",
  "type": "structural",
  "problem": "Business logic is tightly coupled to data access logic; switching databases becomes expensive",
  "solution": "Introduce a Repository abstraction that hides database implementation details from services",
  "consequences": "Additional layer adds some overhead; improves testability and flexibility",
  "codeExample": "// In src/repositories/UserRepository.ts\nexport interface IUserRepository { find(id: string): Promise<User>; save(user: User): Promise<void>; }\nexport class PostgresUserRepository implements IUserRepository { /* implementation */ }",
  "applicableLanguages": ["TypeScript", "JavaScript"],
  "applicableLayers": ["Data Access"],
  "relatedPatterns": ["dp-002", "dp-003"],
  "usageFrequency": "frequently",
  "whenToUse": "Whenever a service needs persistent data storage",
  "whenNotToUse": "Simple scripts or one-off utilities; overkill for prototypes",
  "status": "active",
  "version": "1.0.0"
}
```

---

## Entity: TechnologyChoice

Represents an approved technology with evaluation results and usage guidelines.

### Fields

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | UUID | PK | Unique identifier |
| name | String | NOT NULL | e.g., "React 18" |
| category | Enum | NOT NULL | ["runtime", "framework", "library", "database", "tool"] |
| version | String | NOT NULL | Specific version approved (e.g., "18.2.0") |
| purpose | String | NOT NULL | What problem does it solve in our stack? |
| evaluationScore | Integer | NOT NULL | 0-100 score against criteria |
| evaluationCriteria | JSON | NOT NULL | Scores for each criterion (maintainability, performance, etc.) |
| rationale | String | NOT NULL | Why was this chosen over alternatives? |
| alternativesConsidered | JSON | NOT NULL | Other options evaluated and why they were rejected |
| usageGuidelines | String | NOT NULL | How to use this technology correctly in the project |
| antiPatterns | String[] | NOT NULL | Common mistakes to avoid |
| integratesWithTechnologies | UUID[] | Optional | References to compatible technologies |
| learningResources | String[] | Optional | Links to documentation, tutorials |
| maintenanceOwner | String | Optional | Team member responsible for staying current |
| deprecationStatus | Enum | NOT NULL | ["current", "planned_replacement", "deprecated"] |
| supportUntil | Date | Optional | When will this technology be deprecated? |
| createdAt | DateTime | NOT NULL, Auto | Timestamp |
| version | String | NOT NULL | Semantic version |

### Example Data

```json
{
  "id": "tc-001",
  "name": "Node.js",
  "category": "runtime",
  "version": "20.10.0 LTS",
  "purpose": "Server-side JavaScript runtime for backend services",
  "evaluationScore": 95,
  "evaluationCriteria": {
    "maintainability": 90,
    "performance": 85,
    "community_support": 100,
    "security": 88,
    "ecosystem_maturity": 95,
    "learning_curve": 85,
    "vendor_lock_in_risk": 5
  },
  "rationale": "Largest JavaScript ecosystem; TypeScript support excellent; good for teaching clean code; high developer familiarity in Algerian dev community",
  "alternativesConsidered": {
    "Python": { "score": 92, "reason": "Excellent for data science but lower Algerian developer familiarity" },
    "Go": { "score": 88, "reason": "High performance but too specialized; minimal educational platform precedent" }
  },
  "usageGuidelines": "Always use TypeScript; target Node.js 20+ LTS; use async/await for concurrency; never use callback hell patterns",
  "antiPatterns": ["callback-based promises", "synchronous file I/O", "global state mutations"],
  "integratesWithTechnologies": ["tc-002", "tc-003", "tc-004"],
  "learningResources": ["https://nodejs.org/docs", "https://nodejs.dev/learn"],
  "deprecationStatus": "current",
  "supportUntil": "2026-04-30",
  "version": "1.0.0"
}
```

---

## Entity: CodeReviewCriteria

Checklist items used to evaluate code quality and compliance.

### Fields

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | UUID | PK | Unique identifier |
| checklistItemId | String | NOT NULL | e.g., "CR-001" |
| category | Enum | NOT NULL | ["architecture", "testing", "security", "performance", "readability"] |
| title | String | NOT NULL | Short title of the check |
| description | String | NOT NULL | Detailed explanation |
| applicableTo | Enum[] | NOT NULL | ["backend", "frontend", "both"] |
| examples | JSON | NOT NULL | Good and bad code examples |
| failureCriteria | String | NOT NULL | What constitutes a failure? |
| passCriteria | String | NOT NULL | What constitutes a pass? |
| suggestedFix | String | NOT NULL | How to fix if failed |
| priority | Enum | NOT NULL | ["blocker", "major", "minor"] |
| automatable | Boolean | NOT NULL | Can this be checked by tools? |
| toolName | String | Optional | ESLint rule, SonarQube check, etc. |
| estimatedReviewTime | Integer | NOT NULL | Minutes to check manually |
| relatedStandards | UUID[] | Optional | Links to CodingStandard entities |
| relatedPatterns | UUID[] | Optional | Links to DesignPattern entities |
| createdAt | DateTime | NOT NULL, Auto | Timestamp |
| version | String | NOT NULL | Semantic version |

### Example Data

```json
{
  "id": "crc-001",
  "checklistItemId": "CR-001",
  "category": "architecture",
  "title": "Proper Layer Separation",
  "description": "Code does not violate the dependency flow rules of layered architecture",
  "applicableTo": ["backend", "frontend", "both"],
  "examples": {
    "good": "Services import from Repositories; Controllers import from Services",
    "bad": "Services directly import from Controllers (circular); Components import from Pages"
  },
  "failureCriteria": "Any layer imports from an outer layer or skips intermediate layers",
  "passCriteria": "All imports follow the defined dependency direction; no circular imports",
  "suggestedFix": "Restructure imports to follow the layered model; use TypeScript interfaces to decouple",
  "priority": "blocker",
  "automatable": false,
  "estimatedReviewTime": 5,
  "relatedStandards": ["cs-005"],
  "relatedPatterns": ["dp-001"],
  "version": "1.0.0"
}
```

---

## Entity: TestingStrategy

Defines types of tests, coverage targets, and tooling.

### Fields

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | UUID | PK | Unique identifier |
| testType | Enum | NOT NULL | ["unit", "integration", "e2e", "contract"] |
| language | String | NOT NULL | "TypeScript", "JavaScript", etc. |
| tool | String | NOT NULL | e.g., "Jest", "Vitest", "React Testing Library" |
| toolVersion | String | NOT NULL | Specific version |
| coverageTarget | Integer | NOT NULL | Target percentage (e.g., 80) |
| coverageMinimum | Integer | NOT NULL | Minimum acceptable (e.g., 70) |
| description | String | NOT NULL | When and why to write this type of test |
| guidelines | String | NOT NULL | Best practices for this test type |
| exampleTestCode | String | NOT NULL | Actual test code example |
| commonMistakes | String[] | NOT NULL | Anti-patterns in testing |
| applicableModules | String[] | Optional | Where this test type applies |
| estimatedCoverageTime | Integer | NOT NULL | % time spent on this type |
| createdAt | DateTime | NOT NULL, Auto | Timestamp |
| version | String | NOT NULL | Semantic version |

### Example Data

```json
{
  "id": "ts-001",
  "testType": "unit",
  "language": "TypeScript",
  "tool": "Jest",
  "toolVersion": "29.7.0",
  "coverageTarget": 85,
  "coverageMinimum": 70,
  "description": "Test individual functions and methods in isolation with mocked dependencies",
  "guidelines": "Test behavior not implementation; avoid testing framework internals; use descriptive test names",
  "exampleTestCode": "describe('UserService', () => { it('should find user by email', async () => { const mockRepo = { find: jest.fn().mockResolvedValue(user) }; const service = new UserService(mockRepo); const result = await service.findByEmail('test@example.com'); expect(mockRepo.find).toHaveBeenCalledWith('test@example.com'); }); });",
  "commonMistakes": ["Testing implementation details instead of behavior", "Not mocking external dependencies", "Brittle tests that break on refactoring"],
  "applicableModules": ["src/services", "src/models"],
  "estimatedCoverageTime": 40,
  "version": "1.0.0"
}
```

---

## Entity: StandardsGuideline

Master document that ties all standards together with amendment history.

### Fields

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | UUID | PK | Unique identifier |
| title | String | NOT NULL | e.g., "Clean Code Standards v1.0" |
| description | String | NOT NULL | Overview of what this guideline covers |
| architecturePatternIds | UUID[] | NOT NULL | References to architecture patterns |
| codingStandardIds | UUID[] | NOT NULL | References to coding standards |
| designPatternIds | UUID[] | NOT NULL | References to design patterns |
| technologyChoiceIds | UUID[] | NOT NULL | References to approved technologies |
| codeReviewCriteriaIds | UUID[] | NOT NULL | References to review checklist items |
| testingStrategyIds | UUID[] | NOT NULL | References to testing strategies |
| enforcementLevel | Enum | NOT NULL | ["strict", "pragmatic_with_exceptions"] |
| exceptionProcess | String | NOT NULL | How to request and document exceptions |
| amendmentHistory | JSON | NOT NULL | Array of { date, amendment, rationale, approvedBy } |
| effectiveDate | Date | NOT NULL | When this version became active |
| maintenanceOwner | String | NOT NULL | Team member responsible for maintenance |
| nextReviewDate | Date | NOT NULL | When standards should be reviewed next |
| version | String | NOT NULL | Semantic version |
| status | Enum | NOT NULL | ["draft", "active", "superseded"] |

### Example Data

```json
{
  "id": "sg-001",
  "title": "Clean Code Standards v1.0",
  "description": "Master guideline for all EduAlgeria Platform development across backend and frontend",
  "architecturePatternIds": ["arp-001"],
  "codingStandardIds": ["cs-001", "cs-002", "cs-003"],
  "designPatternIds": ["dp-001", "dp-002", "dp-003"],
  "technologyChoiceIds": ["tc-001", "tc-002", "tc-003", "tc-004"],
  "codeReviewCriteriaIds": ["crc-001", "crc-002", "crc-003"],
  "testingStrategyIds": ["ts-001", "ts-002", "ts-003"],
  "enforcementLevel": "strict",
  "exceptionProcess": "Request via [SPIKE] PR label; must be time-boxed; auto-converted to standards after spike",
  "amendmentHistory": [
    {
      "date": "2026-01-22",
      "amendment": "Initial standards ratification",
      "rationale": "Project launch; established baseline for all development",
      "approvedBy": "Core Team"
    }
  ],
  "effectiveDate": "2026-01-22",
  "maintenanceOwner": "eng-leads@edualgeria.dev",
  "nextReviewDate": "2026-04-22",
  "version": "1.0.0",
  "status": "active"
}
```

---

## Entity Relationships

```
StandardsGuideline
├── many:1 → ArchitecturePattern[]
├── many:1 → CodingStandard[]
├── many:1 → DesignPattern[]
├── many:1 → TechnologyChoice[]
├── many:1 → CodeReviewCriteria[]
└── many:1 → TestingStrategy[]

DesignPattern
├── many:1 → DesignPattern[] (relatedPatterns)
└── many:1 → TechnologyChoice[] (optional applicability)

CodeReviewCriteria
├── many:1 → CodingStandard[] (relatedStandards)
└── many:1 → DesignPattern[] (relatedPatterns)

TechnologyChoice
└── many:1 → TechnologyChoice[] (integratesWithTechnologies)
```

---

## Database Schema Considerations

### Indexing Strategy

```sql
-- For fast lookups
CREATE INDEX idx_coding_standards_language ON coding_standards(language);
CREATE INDEX idx_technology_choices_category ON technology_choices(category);
CREATE INDEX idx_code_review_criteria_category ON code_review_criteria(category);
CREATE INDEX idx_design_patterns_type ON design_patterns(type);

-- For status filtering
CREATE INDEX idx_coding_standards_status ON coding_standards(status);
CREATE INDEX idx_technology_choices_deprecation_status ON technology_choices(deprecation_status);

-- For full-text search
CREATE INDEX idx_standards_guideline_fts ON standards_guidelines USING GIN (to_tsvector('english', title || ' ' || description));
```

### Timestamps and Auditing

All entities include:
- `createdAt`: Automatically set on creation
- `updatedAt`: Automatically updated on modification
- Consider adding `createdBy` and `updatedBy` for audit trail

### Data Integrity Constraints

- Foreign key constraints between StandardsGuideline and all referenced entities
- Unique constraints on name fields within each entity type
- Check constraints on enum fields and version strings
- NOT NULL constraints on required fields

---

## Validation Rules

### ArchitecturePattern
- `name` must be unique across all patterns
- `version` must follow semantic versioning (MAJOR.MINOR.PATCH)
- `layerDefinition` must be a non-empty JSON object
- `dependencyRules` must define clear unidirectional rules

### CodingStandard
- `pattern` (if provided) must be valid regex
- `severity` must be one of: ["error", "warning", "info"]
- `examples.good` and `examples.bad` must be non-empty arrays
- If `automaticallyEnforceable` is true, `toolConfiguration` must not be empty

### DesignPattern
- `type` must be one of: ["creational", "structural", "behavioral"]
- `codeExample` must contain actual code (not placeholder text)
- `usageFrequency` must be one of: ["frequently", "sometimes", "rarely"]
- `relatedPatterns` must not reference itself

### TechnologyChoice
- `version` must follow semantic versioning or LTS format
- `evaluationScore` must be 0-100
- All keys in `evaluationCriteria` must have numeric scores 0-100
- `deprecationStatus` must be one of: ["current", "planned_replacement", "deprecated"]

### CodeReviewCriteria
- `priority` must be one of: ["blocker", "major", "minor"]
- `estimatedReviewTime` must be >= 1 minute
- If `automatable` is true, `toolName` must be provided

### TestingStrategy
- `testType` must be one of: ["unit", "integration", "e2e", "contract"]
- `coverageTarget` must be > `coverageMinimum`
- Both coverage values must be 0-100
- `estimatedCoverageTime` must be 0-100 (percentage)

---

## Next Steps

This data model will be:
1. Implemented in TypeSQL/TypeORM with proper migrations
2. Exposed via REST API (see `contracts/` for OpenAPI specs)
3. Seeded with initial standards data (architecture patterns, coding standards, design patterns, technology choices)
4. Made accessible via Standards Dashboard (frontend)
