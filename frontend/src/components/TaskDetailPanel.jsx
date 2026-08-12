import React from 'react';

export default function TaskDetailPanel({ task, onClose, onEdit }) {
  if (!task) return null;

  const getTagClass = (tag) => {
    if (!tag) return 'tag-default';
    const normalized = tag.toLowerCase();
    if (normalized.includes('ui')) return 'tag-ui';
    if (normalized.includes('ux')) return 'tag-ux';
    if (normalized.includes('marketing')) return 'tag-marketing';
    if (normalized.includes('redação')) return 'tag-copywriting';
    if (normalized.includes('web')) return 'tag-web';
    if (normalized.includes('3d')) return 'tag-3d';
    return 'tag-default';
  };

  const getStatusLabel = (status) => {
    if (status === 'todo') return 'A Fazer';
    if (status === 'in_progress') return 'Em Progresso';
    if (status === 'done') return 'Concluído';
    return status;
  };

  return (
    <aside className="task-detail-panel">
      <div className="panel-header detail-header">
        <div className="panel-title-wrapper">
          <span className={`task-tag-pill ${getTagClass(task.tag)}`}>
            {task.tag || 'Sem Tag'}
          </span>
        </div>
        <div className="detail-actions">
          <button className="btn-icon" onClick={() => onEdit(task)} title="Editar Tarefa">
            ✏️
          </button>
          <button className="panel-close-btn" onClick={onClose} title="Fechar painel">
            ✕
          </button>
        </div>
      </div>

      <div className="panel-content scrollable">
        <h2 className="detail-title">{task.title}</h2>
        
        <div className="detail-meta-grid">
          <div className="meta-item">
            <span className="meta-label">Status</span>
            <span className={`status-pill ${task.status}`}>{getStatusLabel(task.status)}</span>
          </div>
          <div className="meta-item">
            <span className="meta-label">Prioridade</span>
            <span className="meta-value">{task.priority || '-'}</span>
          </div>
          <div className="meta-item">
            <span className="meta-label">Prazo</span>
            <span className="meta-value">{task.due_date || '-'}</span>
          </div>
        </div>

        <div className="detail-description">
          <h3>Descrição</h3>
          <p>{task.description || 'Nenhuma descrição fornecida.'}</p>
        </div>
      </div>
    </aside>
  );
}
