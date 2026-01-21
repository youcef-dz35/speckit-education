# Quickstart: Clean Code Standards Framework

**For**: Developers new to EduAlgeria Platform  
**Time to read**: 15 minutes  
**Goal**: Understand architecture, access standards documentation, apply standards to your code  

---

## Welcome! 👋

You've joined the EduAlgeria Platform development team. Our code is built on **clean code principles**, and this guide will get you up to speed in three sections:

1. **The Architecture** (how code is organized)
2. **The Standards** (rules we follow)
3. **Your First Feature** (how to apply standards)

---

## Section 1: The Architecture

EduAlgeria uses **Layered Architecture with Dependency Injection**. This means code is organized in horizontal layers, and dependencies flow in one direction only.

### Backend Architecture (Node.js + TypeScript + Express)

Picture a three-layer cake:

```
┌──────────────────────────────────────────┐
│ HTTP Routes (Express endpoints)          │  ← Students/teachers interact here
├──────────────────────────────────────────┤
│ Controllers (handle requests)            │  ← Route hits controller
├──────────────────────────────────────────┤
│ Services (do the work)                   │  ← Business logic happens here
├──────────────────────────────────────────┤
│ Repositories (talk to database)          │  ← Data stored/retrieved here
├──────────────────────────────────────────┤
│ PostgreSQL (persistent data)             │  ← The ground truth
└──────────────────────────────────────────┘
```

**The Golden Rule**: Each layer can only talk to the layer immediately below it. Never skip layers, never go backwards.

#### Example Request Flow

```
POST /api/students (Student signup)
  ↓
StudentController.signup()          ← Validates input, calls service
  ↓
StudentService.createStudent()      ← Business logic: hash password, send email
  ↓
StudentRepository.save()            ← Database: INSERT new student
  ↓
PostgreSQL database                 ← Data persisted
```

### Frontend Architecture (React + TypeScript)

```
┌──────────────────────────────────────────┐
│ Pages (SignupPage, CoursePage, etc.)     │  ← User sees this
├──────────────────────────────────────────┤
│ Feature Components (StudentSignup)       │  ← Feature logic here
├──────────────────────────────────────────┤
│ Reusable Components (Button, Form)       │  ← Building blocks
├──────────────────────────────────────────┤
│ Custom Hooks (useStudent, useAuth)       │  ← Shared logic
├──────────────────────────────────────────┤
│ Services / API Client                    │  ← Talk to backend
├──────────────────────────────────────────┤
│ HTTP & Offline Sync                      │  ← TanStack Query, Service Workers
└──────────────────────────────────────────┘
```

**The Golden Rule**: Components should be "dumb" (just display data). Hooks contain the logic.

---

## Section 2: The Standards

We have **three types of standards**:

### 1. Naming Conventions

**TypeScript Classes**: PascalCase, singular noun  
✓ Good: `UserRepository`, `AuthService`, `StudentModel`  
✗ Bad: `user_repository`, `authservice`, `Users`

**TypeScript Methods/Functions**: camelCase  
✓ Good: `getUserById()`, `validateEmail()`  
✗ Bad: `get_user_by_id()`, `ValidateEmail()`

**Variables**: camelCase  
✓ Good: `let studentName = ...`  
✗ Bad: `let student_name = ...`, `let STUDENT_NAME = ...`

**File Names**:
- Classes: `UserRepository.ts` (PascalCase)
- Hooks: `useStudent.ts` (camelCase with "use" prefix)
- Utils: `formatDate.ts` (camelCase)
- Folders: `repositories/`, `services/`, `components/` (kebab-case)

### 2. Code Organization

Your code lives in the right layer. No mixing concerns.

**Services contain business logic** (what your code DOES):

```typescript
// ✓ Good: Service has business logic
export class StudentService {
  constructor(private studentRepo: StudentRepository) {}
  
  async enrollInCourse(studentId: string, courseId: string): Promise<void> {
    const student = await this.studentRepo.findById(studentId);
    if (!student.isEligible(courseId)) {
      throw new Error('Student not eligible for this course');
    }
    student.enroll(courseId);
    await this.studentRepo.save(student);
  }
}
```

**Controllers handle HTTP requests** (adapting requests/responses):

```typescript
// ✓ Good: Controller handles HTTP, calls service
export class StudentController {
  constructor(private studentService: StudentService) {}
  
  async enrollCourse(req: Request, res: Response): Promise<void> {
    const { studentId, courseId } = req.body;
    await this.studentService.enrollInCourse(studentId, courseId);
    res.json({ success: true });
  }
}
```

**Repositories talk to the database** (HOW data is stored):

```typescript
// ✓ Good: Repository abstracts database
export class StudentRepository {
  async findById(id: string): Promise<Student> {
    const row = await db.query('SELECT * FROM students WHERE id = $1', [id]);
    return Student.fromDatabase(row);
  }
  
  async save(student: Student): Promise<void> {
    await db.query('UPDATE students SET ...', [student.data()]);
  }
}
```

### 3. Testing Strategy

**Write Tests First** (or at least alongside code):

- **Unit tests**: Test one function/method in isolation
- **Integration tests**: Test how layers work together
- **E2E tests**: Test complete user journeys

**Target Coverage**: 80% for new code (we measure this in PR reviews)

```typescript
// Example unit test
describe('StudentService', () => {
  it('should reject enrollment if student is not eligible', async () => {
    const mockRepo = { findById: jest.fn() };
    const service = new StudentService(mockRepo);
    mockRepo.findById.mockResolvedValue({ isEligible: () => false });
    
    await expect(
      service.enrollInCourse('s1', 'c1')
    ).rejects.toThrow('not eligible');
  });
});
```

---

## Section 3: Your First Feature

Let's say you're building a feature: **"Teachers can mark assignments as graded"**

### Step 1: Understand the Requirements

- Teacher clicks "Mark as Graded" on an assignment
- System records the timestamp and grade
- Student receives a notification
- Grade is visible in student's transcript

### Step 2: Design the Layers

**Database Layer** (PostgreSQL):
```sql
CREATE TABLE assignment_grades (
  id UUID PRIMARY KEY,
  assignment_id UUID NOT NULL,
  grade_value FLOAT NOT NULL,
  graded_at TIMESTAMP NOT NULL,
  graded_by UUID NOT NULL,
  FOREIGN KEY (assignment_id) REFERENCES assignments(id)
);
```

**Repository**:
```typescript
export interface IAssignmentGradeRepository {
  save(grade: AssignmentGrade): Promise<void>;
  findByAssignmentId(id: string): Promise<AssignmentGrade>;
}

export class AssignmentGradeRepository implements IAssignmentGradeRepository {
  // implement...
}
```

**Service** (the business logic):
```typescript
export class GradingService {
  constructor(
    private gradeRepo: IAssignmentGradeRepository,
    private notificationService: NotificationService
  ) {}
  
  async gradeAssignment(
    assignmentId: string,
    gradeValue: number,
    teacherId: string
  ): Promise<void> {
    // Validate grade is in valid range
    if (gradeValue < 0 || gradeValue > 100) {
      throw new Error('Grade must be 0-100');
    }
    
    // Create grade object
    const grade = new AssignmentGrade({
      assignmentId,
      gradeValue,
      gradedBy: teacherId,
      gradedAt: new Date()
    });
    
    // Save to database
    await this.gradeRepo.save(grade);
    
    // Notify student
    await this.notificationService.notifyAssignmentGraded(assignmentId);
  }
}
```

**Controller** (handles HTTP):
```typescript
export class GradingController {
  constructor(private gradingService: GradingService) {}
  
  async gradeAssignment(req: Request, res: Response): Promise<void> {
    const { assignmentId, gradeValue } = req.body;
    const teacherId = req.user.id;
    
    try {
      await this.gradingService.gradeAssignment(assignmentId, gradeValue, teacherId);
      res.json({ success: true, message: 'Assignment graded' });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
}
```

**Routes** (Express):
```typescript
router.post('/assignments/:id/grade', authenticate, gradingController.gradeAssignment);
```

### Step 3: Write Tests

```typescript
describe('GradingService', () => {
  let service: GradingService;
  let mockGradeRepo: jest.Mocked<IAssignmentGradeRepository>;
  
  beforeEach(() => {
    mockGradeRepo = { save: jest.fn() };
    service = new GradingService(mockGradeRepo, mockNotificationService);
  });
  
  it('should save grade and notify student', async () => {
    await service.gradeAssignment('assign-1', 85, 'teacher-1');
    
    expect(mockGradeRepo.save).toHaveBeenCalledWith(
      expect.objectContaining({
        gradeValue: 85,
        gradedBy: 'teacher-1'
      })
    );
    expect(mockNotificationService.notifyAssignmentGraded).toHaveBeenCalledWith('assign-1');
  });
  
  it('should reject grade > 100', async () => {
    await expect(
      service.gradeAssignment('assign-1', 105, 'teacher-1')
    ).rejects.toThrow('Grade must be 0-100');
  });
});
```

### Step 4: Code Review Checklist

When you submit a PR, reviewers will check:

- ✓ Code follows naming conventions
- ✓ Code organized in proper layers (no Services importing from Controllers)
- ✓ Business logic in Service, not Controller
- ✓ Tests included and >80% coverage
- ✓ No hardcoded values or magic strings
- ✓ Error handling for edge cases
- ✓ TypeScript types are explicit (no `any`)
- ✓ Database queries use parameterized queries (prevent SQL injection)
- ✓ Documentation/comments for complex logic

---

## Where to Find Help

### Documentation

- **Architecture Details**: `specs/001-clean-code-standards/plan.md`
- **Coding Standards**: Standards Dashboard (internal web app)
- **Design Patterns**: `specs/001-clean-code-standards/data-model.md`
- **Technology Stack**: `specs/001-clean-code-standards/research.md`

### Code Examples

Every standard in our system has a real code example from the EduAlgeria Platform codebase. Use them as templates.

### Ask Questions

- 💬 Slack: #development-standards
- 🐛 Issues: Tag with `question` label
- 📧 Email: eng-leads@edualgeria.dev

---

## Common Mistakes (Don't Do These!)

### ❌ Mistake 1: Business Logic in Controllers

```typescript
// ✗ BAD
export class GradingController {
  async grade(req: Request, res: Response) {
    const grade = req.body.grade;
    
    // DON'T do business logic here!
    if (grade < 0 || grade > 100) { ... }
    const timestamp = new Date();
    const student = await db.query('SELECT * FROM students WHERE ...');
    
    res.json({ success: true });
  }
}
```

### ❌ Mistake 2: Circular Dependencies

```typescript
// ✗ BAD - Services importing from Controllers
// src/services/StudentService.ts
import { StudentController } from '../controllers/StudentController';

// This creates a cycle: Controller → Service → Controller
```

### ❌ Mistake 3: Skipping Layers

```typescript
// ✗ BAD - Controller directly hitting database
export class CourseController {
  async getCourse(req: Request, res: Response) {
    const course = await db.query('SELECT * FROM courses WHERE id = ?');
    res.json(course);
  }
}

// ✓ GOOD - Controller → Service → Repository → Database
```

### ❌ Mistake 4: No Tests

Every feature needs tests. Full stop.

### ❌ Mistake 5: Ignoring TypeScript Types

```typescript
// ✗ BAD
const user: any = await userService.getUser(id);

// ✓ GOOD
const user: User = await userService.getUser(id);
```

---

## Next Steps

1. **Read** the Architecture Pattern doc (20 min)
2. **Read** one Design Pattern example (10 min)
3. **Read** the Code Review Checklist (10 min)
4. **Pick a small task** from the backlog
5. **Build it** following the examples above
6. **Submit for review** and learn from feedback

---

## Quick Reference

| Concept | Location | Purpose |
|---------|----------|---------|
| Architecture Pattern | `specs/.../plan.md` | How code is organized |
| Coding Standards | Standards Dashboard | Naming, formatting, style |
| Design Patterns | `specs/.../data-model.md` | Reusable solutions |
| Technology Stack | `specs/.../research.md` | Approved tools |
| Code Review Rules | Standards Dashboard | What reviewers check |
| Testing Guide | `specs/.../data-model.md` | How to write tests |

---

## You've Got This! 🚀

Clean code isn't mysterious or complicated. It's about:

1. **Organizing code** so anyone can find and understand it
2. **Separating concerns** so changes are localized
3. **Testing thoroughly** so refactoring is safe
4. **Following conventions** so code looks familiar

You're joining a team that values quality and learning. Ask questions, submit PRs, get feedback, and iterate. That's how you grow.

Welcome to EduAlgeria Platform! Let's build something great together.
