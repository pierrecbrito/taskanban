import React, { useState, useEffect } from 'react';

const TAG_OPTIONS = ['Design de UI', 'Pesquisa UX', 'Marketing', 'Redação', 'Design Web', 'Design 3D', 'Desenvolvimento'];
const PRIORITY_OPTIONS = ['Alta', 'Média', 'Baixa'];
const DUE_DATE_OPTIONS = ['Hoje', 'Amanhã', 'Em 2 dias'];

export default function TaskFormPanel({ onSubmit, onCancel, initialData, defaultStatus = 'todo' }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState(defaultStatus);
  const [tag, setTag] = useState('Design de UI');
  const [priority, setPriority] = useState('Média');
  const [dueDate, setDueDate] = useState('Hoje');

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title || '');
      setDescription(initialData.description || '');
      setStatus(initialData.status || 'todo');
      setTag(initialData.tag || 'Design de UI');
      setPriority(initialData.priority || 'Média');
      setDueDate(initialData.due_date || 'Hoje');
    } else {
      setStatus(defaultStatus);
      setTitle('');
      setDescription('');
    }
  }, [initialData, defaultStatus]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    onSubmit({
      title: title.trim(),
      description: description.trim(),
      status,
      tag,
      priority,
      due_date: dueDate,
    });
  };

  return (
    <aside className="task-form-panel">
      <div className="panel-header">
        <div className="panel-title-wrapper">
          <span className="panel-icon">📝</span>
          <h3>{initialData ? 'Editar Tarefa' : 'Nova Tarefa'}</h3>
        </div>
        <button className="panel-close-btn" onClick={onCancel} title="Fechar painel">
          ✕
        </button>
      </div>

      <form onSubmit={handleSubmit} className="panel-form-content">
        <div className="form-group">
          <label htmlFor="panel-title">Título *</label>
          <input
            type="text"
            id="panel-title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Digite o título da tarefa"
            required
            autoFocus
          />
        </div>

        <div className="form-group">
          <label htmlFor="panel-description">Descrição</label>
          <textarea
            id="panel-description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Digite a descrição da tarefa"
            rows={3}
          />
        </div>

        <div className="form-group">
          <label htmlFor="panel-status">Status</label>
          <select id="panel-status" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="todo">A Fazer</option>
            <option value="in_progress">Em Progresso</option>
            <option value="done">Concluído / Revisão</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="panel-tag">Tag / Categoria</label>
          <select id="panel-tag" value={tag} onChange={(e) => setTag(e.target.value)}>
            {TAG_OPTIONS.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="panel-priority">Prioridade</label>
          <select id="panel-priority" value={priority} onChange={(e) => setPriority(e.target.value)}>
            {PRIORITY_OPTIONS.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="panel-dueDate">Prazo (Due date)</label>
          <select id="panel-dueDate" value={dueDate} onChange={(e) => setDueDate(e.target.value)}>
            {DUE_DATE_OPTIONS.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>

        <div className="panel-actions">
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancelar
          </button>
          <button type="submit" className="btn btn-primary" disabled={!title.trim()}>
            Salvar
          </button>
        </div>
      </form>
    </aside>
  );
}
