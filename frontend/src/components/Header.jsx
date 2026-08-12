import React from 'react';

export default function Header({
  activeView,
  onViewChange,
  filterSidebarOpen,
  onToggleFilterSidebar,
  activeFilterCount,
  searchQuery,
  onSearchChange,
  onOpenNewTask
}) {
  return (
    <header className="clean-app-header">
      <div className="header-left">
        <div className="app-brand">
          <div className="brand-logo">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L2 12L12 22L22 12L12 2Z" fill="#3B82F6" stroke="#60A5FA" strokeWidth="1.5" />
              <circle cx="12" cy="12" r="3" fill="#FFFFFF" />
            </svg>
          </div>
          <h1 className="brand-title">TaskAnban</h1>
        </div>

        {/* View Switches */}
        <div className="header-view-switches">
          <button
            className={`view-tab ${activeView === 'kanban' ? 'active' : ''}`}
            onClick={() => onViewChange('kanban')}
          >
            Kanban
          </button>
          <button
            className={`view-tab ${activeView === 'list' ? 'active' : ''}`}
            onClick={() => onViewChange('list')}
          >
            Lista
          </button>
          <button
            className={`view-tab ${activeView === 'table' ? 'active' : ''}`}
            onClick={() => onViewChange('table')}
          >
            Tabela
          </button>
        </div>
      </div>

      <div className="header-right">
        {/* Toggle Filter Sidebar Button */}
        <button
          className={`filter-toggle-btn ${filterSidebarOpen ? 'active' : ''}`}
          onClick={onToggleFilterSidebar}
          title="Alternar painel de filtros"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
          </svg>
          Filtros
          {activeFilterCount > 0 && (
            <span className="filter-badge">{activeFilterCount}</span>
          )}
        </button>

        {/* Search input */}
        <div className="header-search">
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

        {/* New Task Button */}
        <button className="btn btn-primary new-task-btn" onClick={onOpenNewTask}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginRight: '6px' }}>
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          Nova Tarefa
        </button>
      </div>
    </header>
  );
}
