import React from 'react';

export const ArchitecturePage: React.FC = () => (
  <div className="page">
    <h2>Architecture Patterns</h2>
    <div className="content">
      <div className="card">
        <h3>Layered Architecture + Dependency Injection</h3>
        <p>Routes → Controllers → Services → Repositories → Models</p>
      </div>
    </div>
  </div>
);

export const DesignPatternsPage: React.FC = () => (
  <div className="page">
    <h2>Design Patterns</h2>
    <div className="content">
      <div className="card">
        <h3>Repository Pattern</h3>
        <p>Abstracts data access from business logic</p>
      </div>
      <div className="card">
        <h3>Dependency Injection</h3>
        <p>Loosely couple components via interface-based dependencies</p>
      </div>
    </div>
  </div>
);

export const CodeReviewPage: React.FC = () => (
  <div className="page">
    <h2>Code Review Checklists</h2>
    <div className="content">
      <div className="card">
        <h3>Architecture Review</h3>
        <p>Verify layer separation and dependency flow</p>
      </div>
      <div className="card">
        <h3>Testing Review</h3>
        <p>Ensure ≥80% test coverage</p>
      </div>
    </div>
  </div>
);

export const TechnologyPage: React.FC = () => (
  <div className="page">
    <h2>Approved Technology Stack</h2>
    <div className="content">
      <div className="card">
        <h3>Backend</h3>
        <p>Node.js 20+ LTS, Express.js, PostgreSQL, TypeScript</p>
      </div>
      <div className="card">
        <h3>Frontend</h3>
        <p>React 18+, TypeScript, Vite, TanStack Query</p>
      </div>
    </div>
  </div>
);
