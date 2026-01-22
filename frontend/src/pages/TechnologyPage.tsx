import React from 'react';

export const TechnologyPage: React.FC = () => (
  <div className="page">
    <h2>Approved Technology Stack</h2>
    <div className="content">
      <div className="card">
        <h3>Backend</h3>
        <ul>
          <li>Node.js 20+ LTS</li>
          <li>Express.js 4.18+</li>
          <li>TypeScript 5.3+</li>
          <li>PostgreSQL 15+</li>
        </ul>
      </div>
      <div className="card">
        <h3>Frontend</h3>
        <ul>
          <li>React 18+</li>
          <li>TypeScript 5.3+</li>
          <li>Vite</li>
          <li>TanStack Query</li>
        </ul>
      </div>
    </div>
  </div>
);
