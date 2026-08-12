import React from 'react';

export default function TaskCard({ task, onEdit, onDelete, onMove, onViewDetails }) {
  const handleDragStart = (e) => {
    e.dataTransfer.setData('text/plain', task.id);
    e.dataTransfer.effectAllowed = 'move';
    setTimeout(() => {
      e.target.classList.add('dragging');
    }, 0);
  };

  const handleDragEnd = (e) => {
    e.target.classList.remove('dragging');
  };

  const getTagClass = (tag) => {
    if (!tag) return 'tag-default';
    const normalized = tag.toLowerCase();
    if (normalized.includes('ui')) return 'tag-ui';
    if (normalized.includes('ux')) return 'tag-ux';
    if (normalized.includes('marketing')) return 'tag-marketing';
    if (normalized.includes('redação') || normalized.includes('copy')) return 'tag-copywriting';
    if (normalized.includes('web')) return 'tag-web';
    if (normalized.includes('3d')) return 'tag-3d';
    return 'tag-default';
  };

  const renderMoveButtons = () => {
    if (task.status === 'todo') {
      return (
        <button className="btn-icon move-btn" onClick={(e) => { e.stopPropagation(); onMove(task.id, 'in_progress'); }} title="Mover para Em Progresso">
          &rarr;
        </button>
      );
    }
    if (task.status === 'in_progress') {
      return (
        <>
          <button className="btn-icon move-btn" onClick={(e) => { e.stopPropagation(); onMove(task.id, 'todo'); }} title="Mover para A Fazer">
            &larr;
          </button>
          <button className="btn-icon move-btn" onClick={(e) => { e.stopPropagation(); onMove(task.id, 'done'); }} title="Mover para Concluídas">
            &rarr;
          </button>
        </>
      );
    }
    if (task.status === 'done') {
      return (
        <button className="btn-icon move-btn" onClick={(e) => { e.stopPropagation(); onMove(task.id, 'in_progress'); }} title="Mover para Em Progresso">
          &larr;
        </button>
      );
    }
    return null;
  };

  return (
    <div
      className="task-card"
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onClick={() => onViewDetails(task)}
    >
      {/* Top Tag Pill */}
      {task.tag && (
        <div className="task-tag-wrapper">
          <span className={`task-tag-pill ${getTagClass(task.tag)}`}>
            {task.tag}
          </span>
        </div>
      )}

      {/* Header & Title */}
      <div className="task-header">
        <h3 className="task-title">{task.title}</h3>
        <div className="task-actions" onClick={(e) => e.stopPropagation()}>
          <button className="btn-icon edit" onClick={() => onEdit(task)} title="Editar">
            <svg viewBox="0 0 24 24" width="15" height="15" stroke="currentColor" strokeWidth="2" fill="none">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
            </svg>
          </button>
          <button className="btn-icon delete" onClick={() => onDelete(task.id)} title="Excluir">
            <svg viewBox="0 0 24 24" width="15" height="15" stroke="currentColor" strokeWidth="2" fill="none">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
          </button>
        </div>
      </div>

      {/* Description */}
      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      {/* Footer: Move Buttons */}
      <div className="task-footer" onClick={(e) => e.stopPropagation()}>
        <div className="task-priority-indicator">
          {task.priority && <span className="task-priority-badge">{task.priority}</span>}
        </div>
        <div className="task-move-actions">
          {renderMoveButtons()}
        </div>
      </div>
    </div>
  );
}
