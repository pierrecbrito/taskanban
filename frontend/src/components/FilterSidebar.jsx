import React from 'react';

const DUE_DATE_OPTIONS = ['Hoje', 'Amanhã', 'Em 2 dias'];
const PRIORITY_OPTIONS = ['Alta', 'Média', 'Baixa'];

export default function FilterSidebar({
  allTasks = [],
  filters,
  onFilterChange,
  onClearSection,
  onClearAll,
  isOpen = true
}) {
  if (!isOpen) return null;

  // Calculate dynamic counts based on current allTasks
  const getCount = (key, value) => {
    return allTasks.filter((t) => {
      if (key === 'due_date') return t.due_date === value;
      if (key === 'priority') return t.priority === value;
      return false;
    }).length;
  };

  const handleCheckboxChange = (section, value) => {
    const currentValues = filters[section] || [];
    const newValues = currentValues.includes(value)
      ? currentValues.filter((v) => v !== value)
      : [...currentValues, value];
    onFilterChange(section, newValues);
  };

  return (
    <aside className="filter-sidebar">
      <div className="filter-sidebar-header">
        <h3>Filtros</h3>
        <button className="clear-all-btn" onClick={onClearAll}>Limpar Todos</button>
      </div>

      {/* Due date Section */}
      <div className="filter-section">
        <div className="filter-section-header">
          <span className="filter-title">Prazo</span>
          <button className="clear-btn" onClick={() => onClearSection('due_date')}>Limpar</button>
        </div>
        <div className="filter-options-list">
          {DUE_DATE_OPTIONS.map((dueDate) => {
            const isChecked = (filters.due_date || []).includes(dueDate);
            const count = getCount('due_date', dueDate);
            return (
              <label key={dueDate} className="filter-item">
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => handleCheckboxChange('due_date', dueDate)}
                />
                <span className="checkbox-custom"></span>
                <span className="filter-label-text">{dueDate}</span>
                <span className="filter-count">{count}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Priority Section */}
      <div className="filter-section">
        <div className="filter-section-header">
          <span className="filter-title">Prioridade</span>
          <button className="clear-btn" onClick={() => onClearSection('priority')}>Limpar</button>
        </div>
        <div className="filter-options-list">
          {PRIORITY_OPTIONS.map((priority) => {
            const isChecked = (filters.priority || []).includes(priority);
            const count = getCount('priority', priority);
            return (
              <label key={priority} className="filter-item">
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => handleCheckboxChange('priority', priority)}
                />
                <span className="checkbox-custom"></span>
                <span className="filter-label-text">{priority}</span>
                <span className="filter-count">{count}</span>
              </label>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
