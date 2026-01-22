import React from 'react';

export const DesignPatternsPage: React.FC = () => (
  <div className="page">
    <h2>Design Patterns</h2>
    <div className="content">
      <div className="card">
        <h3>Repository Pattern</h3>
        <p>Abstraction layer for data access operations</p>
      </div>
      <div className="card">
        <h3>Dependency Injection</h3>
        <p>Decouple components through constructor injection</p>
      </div>
    </div>
  </div>
);
