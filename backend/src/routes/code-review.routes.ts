import { Router, Request, Response } from 'express';

export class CodeReviewRoutes {
  public static router: Router = Router();

  private static initializeRoutes(): void {
    CodeReviewRoutes.router.get('/', this.getCodeReviewCriteria);
    CodeReviewRoutes.router.post('/checklist', this.generateChecklist);
  }

  private static getCodeReviewCriteria(req: Request, res: Response): void {
    res.json({
      message: 'GET /api/code-review-criteria',
      criteria: [
        {
          id: 'crc-001',
          title: 'Proper Layer Separation',
          category: 'architecture',
          priority: 'blocker',
        },
        {
          id: 'crc-002',
          title: 'Test Coverage >= 80%',
          category: 'testing',
          priority: 'major',
        },
      ],
    });
  }

  private static generateChecklist(req: Request, res: Response): void {
    res.json({
      checklistId: 'cklist-001',
      generatedAt: new Date().toISOString(),
      prType: req.body.pullRequestType,
      items: [
        { id: 'crc-001', title: 'Proper Layer Separation', checked: false },
        { id: 'crc-002', title: 'Test Coverage >= 80%', checked: false },
      ],
    });
  }
}

new CodeReviewRoutes();
