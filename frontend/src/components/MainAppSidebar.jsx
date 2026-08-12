import React, { useState } from 'react';

export default function MainAppSidebar({ activeProject, onSelectProject, onOpenNewTask }) {
  const [collapsed, setCollapsed] = useState(false);
  const [expandedSections, setExpandedSections] = useState({
    favorites: true,
    allProjects: true,
    company: true,
  });

  const toggleSection = (section) => {
    setExpandedSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  return (
    <aside className={`main-app-sidebar ${collapsed ? 'collapsed' : ''}`}>
      {/* Top Header & Search */}
      <div className="sidebar-top">
        <div className="sidebar-logo">
          <div className="logo-icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 12L12 22L22 12L12 2Z" fill="#3B82F6" stroke="#60A5FA" strokeWidth="1.5" />
              <circle cx="12" cy="12" r="3" fill="#FFFFFF" />
            </svg>
          </div>
          {!collapsed && <span className="logo-text">TaskAnban</span>}
          <button className="collapse-btn" onClick={() => setCollapsed(!collapsed)} title="Toggle Sidebar">
            {collapsed ? '»' : '«'}
          </button>
        </div>

        {!collapsed && (
          <div className="sidebar-search">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input type="text" placeholder="Search..." />
          </div>
        )}
      </div>

      {/* Nav Content */}
      {!collapsed && (
        <div className="sidebar-nav">
          {/* Favorites */}
          <div className="nav-group">
            <div className="nav-group-header" onClick={() => toggleSection('favorites')}>
              <span>Favorites</span>
              <span className="chevron">{expandedSections.favorites ? '▾' : '▸'}</span>
            </div>
            {expandedSections.favorites && (
              <ul className="nav-list">
                <li className="nav-item active">
                  <span className="dot dot-green"></span>
                  <span className="item-text">Over9k: Gamers app</span>
                  <span className="star">★</span>
                </li>
                <li className="nav-item">
                  <span className="dot dot-blue"></span>
                  <span className="item-text">AfterMidnight</span>
                  <span className="star">★</span>
                </li>
              </ul>
            )}
          </div>

          {/* All projects */}
          <div className="nav-group">
            <div className="nav-group-header" onClick={() => toggleSection('allProjects')}>
              <span>All projects</span>
              <span className="chevron">{expandedSections.allProjects ? '▾' : '▸'}</span>
            </div>
            {expandedSections.allProjects && (
              <ul className="nav-list">
                <li className="nav-item active">
                  <span className="icon">●</span>
                  <span className="item-text">Over9k: Gamers app</span>
                  <span className="star">★</span>
                </li>
                <li className="nav-subitem">◇ Overview</li>
                <li className="nav-subitem">◇ Branding</li>
                <li className="nav-subitem active">◆ Mobile app for iOS</li>
                <li className="nav-subitem">◇ Landing page</li>
                <li className="nav-subitem">◇ Development</li>
                <li className="nav-action" onClick={onOpenNewTask}>
                  + Create new task
                </li>

                <li className="nav-item">
                  <span className="icon">○</span>
                  <span className="item-text">Guitar Tuner</span>
                </li>
                <li className="nav-item">
                  <span className="icon">○</span>
                  <span className="item-text">AfterMidnight</span>
                  <span className="star">☆</span>
                </li>
                <li className="nav-item">
                  <span className="icon">○</span>
                  <span className="item-text">Doctor+</span>
                  <span className="star">☆</span>
                </li>
              </ul>
            )}
          </div>

          {/* Company's stuff */}
          <div className="nav-group">
            <div className="nav-group-header" onClick={() => toggleSection('company')}>
              <span>Company's stuff</span>
              <span className="chevron">{expandedSections.company ? '▾' : '▸'}</span>
            </div>
            {expandedSections.company && (
              <ul className="nav-list">
                <li className="nav-item"><span className="icon">○</span> Dribbble shots</li>
                <li className="nav-item"><span className="icon">○</span> Behance cases</li>
                <li className="nav-item"><span className="icon">○</span> MP redesign concept</li>
                <li className="nav-item"><span className="icon">○</span> Brand book logotype</li>
              </ul>
            )}
          </div>
        </div>
      )}

      {/* Bottom Profile / Mic Icon */}
      <div className="sidebar-footer">
        <div className="user-avatar-badge">
          <span>PB</span>
        </div>
      </div>
    </aside>
  );
}
