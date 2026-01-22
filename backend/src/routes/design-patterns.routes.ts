import { Router, Request, Response } from 'express';

export class DesignPatternRoutes {
  public static router: Router = Router();

  private static initializeRoutes(): void {
    DesignPatternRoutes.router.get('/', this.getAllPatterns);
    DesignPatternRoutes.router.post('/', this.createPattern);
  }

  private static getAllPatterns(req: Request, res: Response): void {
    res.json({
      message: 'GET /api/design-patterns',
      patterns: [
        { id: 'dp-001', name: 'Repository Pattern', type: 'structural' },
        { id: 'dp-002', name: 'Dependency Injection', type: 'creational' },
      ],
    });
  }

  private static createPattern(req: Request, res: Response): void {
    res.status(201).json({ message: 'Design pattern created', body: req.body });
  }
}

new DesignPatternRoutes();
