import express, { Express, Request, Response, NextFunction } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import { v4 as uuidv4 } from 'uuid';
import { StandardsRoutes } from './routes/standards.routes';
import { ArchitectureRoutes } from './routes/architecture.routes';
import { DesignPatternRoutes } from './routes/design-patterns.routes';
import { TechnologyRoutes } from './routes/technology.routes';
import { CodeReviewRoutes } from './routes/code-review.routes';
import { TestingStrategyRoutes } from './routes/testing-strategy.routes';
import { logger } from './config/logger';

const app: Express = express();
const PORT: string | number = process.env.PORT || 3000;

// Middleware: Security Headers
app.use(helmet());

// Middleware: CORS
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || '*',
    credentials: true,
  })
);

// Middleware: Body parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Middleware: Request ID tracking for logging
app.use((req: Request, res: Response, next: NextFunction): void => {
  req.id = uuidv4();
  logger.info(`[${req.method}] ${req.path}`, { requestId: req.id });
  next();
});

// Health check endpoint
app.get('/health', (req: Request, res: Response): void => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// API Routes
app.use('/api/standards', StandardsRoutes.router);
app.use('/api/architecture-patterns', ArchitectureRoutes.router);
app.use('/api/design-patterns', DesignPatternRoutes.router);
app.use('/api/technologies', TechnologyRoutes.router);
app.use('/api/code-review-criteria', CodeReviewRoutes.router);
app.use('/api/testing-strategies', TestingStrategyRoutes.router);

// API Documentation
app.get('/docs', (req: Request, res: Response): void => {
  res.json({
    message: 'EduAlgeria Clean Code Standards Framework API',
    version: '1.0.0',
    description: 'API for managing clean code architecture standards, design patterns, and technology choices',
    endpoints: {
      standards: '/api/standards',
      architecturePatterns: '/api/architecture-patterns',
      designPatterns: '/api/design-patterns',
      technologies: '/api/technologies',
      codeReviewCriteria: '/api/code-review-criteria',
      testingStrategies: '/api/testing-strategies',
    },
  });
});

// 404 Handler
app.use((req: Request, res: Response): void => {
  res.status(404).json({
    error: 'Not Found',
    message: `The resource ${req.path} does not exist`,
    path: req.path,
  });
});

// Error Handler
app.use(
  (err: Error, req: Request, res: Response, next: NextFunction): void => {
    logger.error('Unhandled error', { error: err.message, stack: err.stack });
    res.status(500).json({
      error: 'Internal Server Error',
      message: process.env.NODE_ENV === 'development' ? err.message : 'An unexpected error occurred',
    });
  }
);

// Start server
if (require.main === module) {
  app.listen(PORT, (): void => {
    logger.info(`Server running on http://localhost:${PORT}`);
    logger.info(`API Documentation: http://localhost:${PORT}/docs`);
  });
}

export default app;
