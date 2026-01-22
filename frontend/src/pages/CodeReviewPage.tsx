import React from 'react';

export const CodeReviewPage: React.FC = () => (
  <div className="page">
    <h2>Code Review Standards</h2>
    <div className="content">
      <div className="card">
        <h3>Architecture Review</h3>
        <p>Verify layered architecture compliance and dependency flow</p>
      </div>
      <div className="card">
        <h3>Testing Review</h3>
        <p>Check unit, integration, and component test coverage</p>
      </div>
      <div className="card">
        <h3>Security Review</h3>
        <p>Verify OWASP best practices and input validation</p>
      </div>
    </div>
  </div>
);
