import React from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../service/contextProvider';
import './dashboard.css';

export default function Dashboard() {
  const { user } = useAppContext();

  return (
    <div className="dashboard-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="badge-glow">Next-Gen DSA Visualizer</div>
          <h1 className="hero-title">
            Visualize Algorithms.<br />
            <span className="gradient-text">Compete in Real-Time.</span>
          </h1>
          <p className="hero-subtitle">
            An interactive learning hub designed for students. Code in our integrated IDE, track progress, map algorithm pathways, and challenge competitors with live WebSocket sessions!
          </p>
          <div className="hero-cta">
            {user ? (
              <Link to="/ide" className="btn-cta btn-primary-cta">Enter the IDE</Link>
            ) : (
              <>
                <Link to="/login" className="btn-cta btn-primary-cta">Get Started Free</Link>
                <a href="#features" className="btn-cta btn-secondary-cta">Explore Features</a>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Main Stats / Why Students Love It */}
      <section className="benefits-section">
        <div className="section-header">
          <h2 className="section-title">Why Students Succeed Here</h2>
          <p className="section-desc">Traditional dynamic dashboards look boring. We build tools that make learning data structures engaging, interactive, and community-driven.</p>
        </div>
        
        <div className="benefits-grid">
          <div className="benefit-card">
            <div className="benefit-icon">🎓</div>
            <h3>Structured for Students</h3>
            <p>From university exams to FAANG technical interviews, we structure learning paths that bridge the gap between theory and code execution.</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">⏱️</div>
            <h3>Active Progress Tracing</h3>
            <p>Maintain consistent coding streaks and logging stats. Track solved questions using custom sheets and revision lists designed to identify logic gaps.</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">🚀</div>
            <h3>Live Mentorship & Competitors</h3>
            <p>Never learn alone. Find peer competitors online and trigger split-screen live coding mock interviews in seconds.</p>
          </div>
        </div>
      </section>

      {/* Features Overview */}
      <section id="features" className="features-section">
        <div className="section-header">
          <h2 className="section-title">Core Platform Features</h2>
        </div>
        
        <div className="features-grid">
          <div className="feature-item">
            <div className="feature-preview visualizer-preview">
              <div className="node-bar-chart">
                <div className="bar" style={{height: '60%'}}></div>
                <div className="bar active-bar" style={{height: '85%'}}></div>
                <div className="bar" style={{height: '40%'}}></div>
                <div className="bar" style={{height: '95%'}}></div>
                <div className="bar active-bar" style={{height: '70%'}}></div>
              </div>
            </div>
            <div className="feature-text">
              <h3>Algorithm Visualizer</h3>
              <p>Step through sorting arrays, tree traversals, and graph pathways node-by-node. Control playback speeds to lock down algorithmic principles visually.</p>
              <div className="tags">
                <span>Sorting</span><span>Trees</span><span>Graphs</span><span>Recursion</span>
              </div>
            </div>
          </div>

          <div className="feature-item reverse-row">
            <div className="feature-preview websocket-preview">
              <div className="chat-box-mock">
                <div className="chat-msg"><strong>Competitor:</strong> I solved in O(N log N)!</div>
                <div className="chat-msg user-msg"><strong>You:</strong> Awesome! Working on O(N) space now...</div>
                <div className="live-badge-glow">● WebSocket Live</div>
              </div>
            </div>
            <div className="feature-text">
              <h3>Real-Time Group Battling</h3>
              <p>Powered by active WebSockets. Create coding rooms, invite competitors, discuss solutions instantly, and debug tricky bugs collaboratively.</p>
              <div className="tags">
                <span>WebSockets</span><span>Live Chat</span><span>Split Code</span><span>Rankings</span>
              </div>
            </div>
          </div>

          <div className="feature-item">
            <div className="feature-preview sheet-preview">
              <div className="progress-bar-circle">
                <svg viewBox="0 0 36 36" className="circular-chart">
                  <path className="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  <path className="circle" strokeDasharray="75, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  <text x="18" y="20.35" className="percentage">75%</text>
                </svg>
              </div>
            </div>
            <div className="feature-text">
              <h3>ChainSheets & Revision Board</h3>
              <p>A smart question tracker to keep your coding routine structured. Save revision notes, tag difficulty indicators, and index key logic setups before exams.</p>
              <div className="tags">
                <span>Problem Sheets</span><span>Revision</span><span>Stats</span><span>Tags</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="cta-banner">
        <h2>Ready to Level Up Your Coding Game?</h2>
        <p>Join thousands of developer students learning DSA and battling competitors in real time.</p>
        <div className="footer-cta">
          {user ? (
            <Link to="/ide" className="btn-cta btn-primary-cta">Enter the Workspace</Link>
          ) : (
            <Link to="/login" className="btn-cta btn-primary-cta">Start Coding Now</Link>
          )}
        </div>
      </section>
    </div>
  );
}
