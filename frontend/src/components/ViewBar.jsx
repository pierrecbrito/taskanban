import React from 'react';

export default function ViewBar({
  activeView,
  onViewChange,
  activeFilterCount,
  onToggleFilterSidebar,
  filterSidebarOpen,
  onOpenNewTask,
  searchQuery,
  onSearchChange
}) {
  return (
    <div className="view-bar-container">
      {/* Left view switches */}
      <div className="view-switches">
        <button
          className={`view-btn ${activeView === 'kanban' ? 'active' : ''}`}
          onClick={() => onViewChange('kanban')}
        >
          Kanban
        </button>
        <button
          className={`view-btn ${activeView === 'list' ? 'active' : ''}`}
          onClick={() => onViewChange('list')}
        >
          List view
        </button>
        <button
          className={`view-btn ${activeView === 'table' ? 'active' : ''}`}
          onClick={() => onViewChange('table')}
        >
          Table view
        </button>
      </div>

      {/* Right controls: Filter button, Search & New Task */}
      <div className="view-controls">
        <button
          className={`filter-toggle-btn ${filterSidebarOpen ? 'active' : ''}`}
          onClick={onToggleFilterSidebar}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
          </svg>
          Filter
          {activeFilterCount > 0 && (
            <span className="filter-count-badge">{activeFilterCount}</span>
          )}
        </button>

        <div className="quick-search-box">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Buscar tarefas..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        <button className="btn btn-primary new-task-main-btn" onClick={onOpenNewTask}>
          + Nova Tarefa
        </button>
      </div>
    </div>
  );
}
