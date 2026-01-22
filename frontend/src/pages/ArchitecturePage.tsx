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
