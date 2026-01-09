import { useState } from 'react';
import './Hero.css'; // We'll create a simple CSS file for specific hero styles if needed or use inline/module

const Hero = () => {
  const [copied, setCopied] = useState(false);

  const copyCommand = () => {
    navigator.clipboard.writeText('npm create storybook@latest');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="hero-container">
      <div className="hero-content">
        <h1 className="hero-title">Build, test & document components</h1>
        <p className="hero-subtitle">
          Storybook is a frontend workshop for building UI components and pages in isolation. 
          Thousands of teams use it for UI development, testing, and documentation. It's open source and free.
        </p>

        <div className="hero-actions">
          <button className="btn-primary">Get Started</button>
          <div className="command-block" onClick={copyCommand}>
            <span className="command-text">npm create storybook@latest</span>
            <span className="copy-icon">
              {copied ? '✓' : (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                </svg>
              )}
            </span>
          </div>
        </div>

        <div className="hero-stats">
          <div className="stat-item">
            <span className="stat-value">34.84m</span>
            <span className="stat-label">Installs per month</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">2282</span>
            <span className="stat-label">Contributors</span>
          </div>
        </div>
      </div>
      
      <div className="version-badge">
        <span className="version-label">Version</span>
        <span className="version-number">10</span> 
        {/* Note: Screenshot says 10, though current real version is 7/8. Sticking to screenshot. */}
      </div>
    </div>
  );
};

export default Hero;
