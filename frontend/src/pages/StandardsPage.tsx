import React from 'react';

export const StandardsPage: React.FC = () => {
  return (
    <div className="page">
      <h2>Coding Standards</h2>
      <p>Manage and view all coding standards for EduAlgeria Platform development.</p>
      <div className="content">
        <div className="card">
          <h3>TypeScript Naming Conventions</h3>
          <p>Classes: PascalCase, Methods: camelCase, Variables: camelCase</p>
        </div>
        <div className="card">
          <h3>Code Organization</h3>
          <p>Layered architecture with clear separation of concerns.</p>
        </div>
      </div>
    </div>
  );
};
