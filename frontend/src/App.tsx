import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { StandardsPage } from './pages/StandardsPage';
import { ArchitecturePage } from './pages/ArchitecturePage';
import { DesignPatternsPage } from './pages/DesignPatternsPage';
import { CodeReviewPage } from './pages/CodeReviewPage';
import { TechnologyPage } from './pages/TechnologyPage';
import './App.css';

export const App: React.FC = () => {
  return (
    <Router>
      <div className="app">
        <header className="header">
          <h1>EduAlgeria Clean Code Standards Framework</h1>
          <nav className="nav">
            <Link to="/">Standards</Link>
            <Link to="/architecture">Architecture</Link>
            <Link to="/design-patterns">Design Patterns</Link>
            <Link to="/code-review">Code Review</Link>
            <Link to="/technology">Technology</Link>
          </nav>
        </header>

        <main className="main">
          <Routes>
            <Route path="/" element={<StandardsPage />} />
            <Route path="/architecture" element={<ArchitecturePage />} />
            <Route path="/design-patterns" element={<DesignPatternsPage />} />
            <Route path="/code-review" element={<CodeReviewPage />} />
            <Route path="/technology" element={<TechnologyPage />} />
          </Routes>
        </main>

        <footer className="footer">
          <p>© 2026 EduAlgeria Platform - Building Clean Code Together</p>
        </footer>
      </div>
    </Router>
  );
};

export default App;
