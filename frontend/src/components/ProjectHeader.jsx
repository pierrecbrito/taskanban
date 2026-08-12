import React from 'react';

export default function ProjectHeader() {
  return (
    <header className="project-header-container">
      {/* Title + Link */}
      <div className="project-title-row">
        <h1 className="project-main-title">
          <span className="title-circle">○</span> Over9k: Gamers app
          <button className="link-btn" title="Share link">🔗</button>
        </h1>

        {/* Sub-nav items */}
        <div className="project-nav-tabs">
          <span className="tab-item">◇ Overview</span>
          <span className="tab-item">◇ Branding</span>
          <span className="tab-item active">◆ Mobile app for iOS</span>
          <span className="tab-item">◇ Landing page</span>
          <span className="tab-item">◇ Development</span>
        </div>
      </div>

      {/* Hero Banner Card */}
      <div className="project-hero-card">
        <div className="hero-header">
          <h2>
            Mobile App for iOS
            <button className="external-link-btn" title="Open project details">↗</button>
          </h2>
        </div>
        <p className="hero-description">
          Over9k: Gamers app is a social network for gamers. Designed for streaming various games, communication, finding friends for joint games.
        </p>

        <div className="hero-meta-row">
          <div className="meta-badge timer-badge">
            <span className="badge-icon">⏱</span>
            <span>28d, 2h, 28min</span>
          </div>
          <div className="meta-badge date-badge">
            <span className="badge-icon">🚩</span>
            <span>24.02.2024 - 12.07.2024</span>
          </div>
        </div>
      </div>
    </header>
  );
}
