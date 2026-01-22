import { Router, Request, Response } from 'express';

export class TechnologyRoutes {
  public static router: Router = Router();

  private static initializeRoutes(): void {
    TechnologyRoutes.router.get('/', this.getApprovedTechnologies);
    TechnologyRoutes.router.post('/', this.approveTechnology);
    TechnologyRoutes.router.post('/evaluate', this.evaluateTechnology);
  }

  private static getApprovedTechnologies(req: Request, res: Response): void {
    res.json({
      message: 'Approved technologies in the stack',
      technologies: [
        { id: 'tc-001', name: 'Node.js', version: '20+', category: 'runtime' },
        { id: 'tc-002', name: 'Express.js', version: '4.18+', category: 'framework' },
        { id: 'tc-003', name: 'React', version: '18+', category: 'framework' },
      ],
    });
  }

  private static approveTechnology(req: Request, res: Response): void {
    res.status(201).json({ message: 'Technology approved', body: req.body });
  }

  private static evaluateTechnology(req: Request, res: Response): void {
    res.json({
      technology: req.body.technologyName,
      score: 95,
      recommendation: 'approved',
    });
  }
}

new TechnologyRoutes();
