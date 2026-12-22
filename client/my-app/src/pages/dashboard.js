import React from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../service/contextProvider';
import './dashboard.css';

const FEATURES = [
  {
    title: 'Sorting Visualizer',
    description: 'Watch sorting algorithms step by step with adjustable array size and speed.',
    to: '/sorting',
    cta: 'Open Sorting',
    tags: ['Arrays', 'Speed Control'],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="6" y1="20" x2="6" y2="14" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="18" y1="20" x2="18" y2="10" />
      </svg>
    ),
  },
  {
    title: 'Trees (BST)',
    description: 'Build a Binary Search Tree and animate inorder, preorder, and postorder traversals.',
    to: '/trees',
    cta: 'Open Trees',
    tags: ['BST', 'Traversals'],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="5" r="2.5" />
        <circle cx="6" cy="18" r="2.5" />
        <circle cx="18" cy="18" r="2.5" />
        <line x1="10.8" y1="7.2" x2="7.2" y2="15.8" />
        <line x1="13.2" y1="7.2" x2="16.8" y2="15.8" />
      </svg>
    ),
  },
  {
    title: 'Graphs & Pathfinding',
    description: 'Draw walls on Dijkstra’s grid and visualize BFS and DFS graph traversals.',
    to: '/graphs',
    cta: 'Open Graphs',
    tags: ['Dijkstra', 'BFS / DFS'],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="5" cy="12" r="2.5" />
        <circle cx="12" cy="5" r="2.5" />
        <circle cx="19" cy="12" r="2.5" />
        <circle cx="12" cy="19" r="2.5" />
        <line x1="7" y1="10" x2="10" y2="7" />
        <line x1="14" y1="7" x2="17" y2="10" />
        <line x1="17" y1="14" x2="14" y2="17" />
        <line x1="10" y1="17" x2="7" y2="14" />
      </svg>
    ),
  },
  {
    title: 'Learn DSA',
    description: 'Topic-wise guides covering concepts, code examples, and complexity tables.',
    to: '/learn',
    cta: 'Start Learning',
    tags: ['Notes', 'Complexity'],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </svg>
    ),
  },
  {
    title: 'Online IDE & AI Review',
    description: 'Organize files, write and run code, and get instant AI feedback on errors and complexity.',
    to: '/ide',
    cta: 'Open IDE',
    tags: ['C++ Runner', 'AI Review'],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    title: 'ChainSheet',
    description: 'Curated DSA problem sheets with progress checkboxes, personal notes, and comments.',
    to: '/chainSheet',
    cta: 'Open ChainSheet',
    tags: ['Sheets', 'Notes & Chat'],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </svg>
    ),
  },
];

export default function Dashboard() {
  const { user } = useAppContext();

  return (
    <div className="dashboard-page">
      {/* Hero */}
      <section className="hero-section">
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-content">
          <div className="badge-glow">DSA Visualizer</div>
          <h1 className="hero-title">
            Visualize Algorithms.<br />
            <span className="gradient-text">Practice in One Place.</span>
          </h1>
          <p className="hero-subtitle">
            Interactive visualizers, concise DSA guides, a built-in IDE with AI review, and curated problem sheets.
          </p>
          <div className="hero-cta">
            {user ? (
              <Link to="/ide" className="btn-cta btn-primary-cta">Open IDE</Link>
            ) : (
              <Link to="/login" className="btn-cta btn-primary-cta">Get Started</Link>
            )}
            <a href="#features" className="btn-cta btn-secondary-cta">Explore Tools</a>
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section id="features" className="features-section">
        <div className="section-header">
          <h2 className="section-title">Everything Inside</h2>
          <p className="section-desc">Jump straight into any tool below.</p>
        </div>

        <div className="features-cards-grid">
          {FEATURES.map((feature) => (
            <article key={feature.to} className="feature-card">
              <div className="feature-card-top">
                <div className="feature-icon-box">{feature.icon}</div>
                <div className="feature-tags">
                  {feature.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <Link to={feature.to} className="feature-card-btn">
                {feature.cta}
                <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* Compact CTA */}
      <section className="cta-banner">
        <h2>{user ? 'Ready to keep building?' : 'Create a free account'}</h2>
        <p>
          {user
            ? 'Save workspace files, track solved problems, and update your profile anytime.'
            : 'Unlock the Online IDE, AI code review, and ChainSheet progress tracking.'}
        </p>
        <div className="footer-cta">
          {user ? (
            <>
              <Link to="/chainSheet" className="btn-cta btn-primary-cta">Go to ChainSheet</Link>
              <Link to="/edit-profile" className="btn-cta btn-secondary-cta">Edit Profile</Link>
            </>
          ) : (
            <Link to="/login" className="btn-cta btn-primary-cta">Sign In Free</Link>
          )}
        </div>
      </section>
    </div>
  );
}
