import React, { useState, useEffect } from 'react';

const TAG_OPTIONS = ['UI design', 'UX research', 'Marketing', 'Copywriting', 'Web design', '3D design', 'Development'];
const ASSIGNED_OPTIONS = ['Arron', 'Swati', 'Ronald', 'Deskit', 'Harry', 'Unassigned'];
const PROJECT_OPTIONS = ['Caterpillar', 'Bridgestone', 'Indigo maker', 'Over9k: Gamers app'];
const PRIORITY_OPTIONS = ['High', 'Medium', 'Low'];
const DUE_DATE_OPTIONS = ['Today', 'Tomorrow', 'After 2 days'];

export default function TaskForm({ onSubmit, onCancel, initialData, defaultStatus = 'todo' }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState(defaultStatus);
  const [tag, setTag] = useState('UI design');
  const [assignedTo, setAssignedTo] = useState('Unassigned');
  const [project, setProject] = useState('Over9k: Gamers app');
  const [priority, setPriority] = useState('Medium');
  const [dueDate, setDueDate] = useState('Today');

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title || '');
      setDescription(initialData.description || '');
      setStatus(initialData.status || 'todo');
      setTag(initialData.tag || 'UI design');
      setAssignedTo(initialData.assigned_to || 'Unassigned');
      setProject(initialData.project || 'Over9k: Gamers app');
      setPriority(initialData.priority || 'Medium');
      setDueDate(initialData.due_date || 'Today');
    } else {
      setStatus(defaultStatus);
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
      assigned_to: assignedTo,
      project,
      priority,
      due_date: dueDate,
    });
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>{initialData ? 'Editar Tarefa' : 'Nova Tarefa'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Título *</label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Digite o título da tarefa"
              required
              autoFocus
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Descrição</label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Digite a descrição da tarefa"
              rows={3}
            />
          </div>

          <div className="form-grid-2">
            <div className="form-group">
              <label htmlFor="tag">Tag / Categoria</label>
              <select id="tag" value={tag} onChange={(e) => setTag(e.target.value)}>
                {TAG_OPTIONS.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="status">Status</label>
              <select id="status" value={status} onChange={(e) => setStatus(e.target.value)}>
                <option value="todo">To do</option>
                <option value="in_progress">In progress</option>
                <option value="done">Done / Review</option>
              </select>
            </div>
          </div>

          <div className="form-grid-2">
            <div className="form-group">
              <label htmlFor="assignedTo">Responsável (Assigned to)</label>
              <select id="assignedTo" value={assignedTo} onChange={(e) => setAssignedTo(e.target.value)}>
                {ASSIGNED_OPTIONS.map((a) => (
                  <option key={a} value={a}>{a}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="project">Projeto</label>
              <select id="project" value={project} onChange={(e) => setProject(e.target.value)}>
                {PROJECT_OPTIONS.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-grid-2">
            <div className="form-group">
              <label htmlFor="priority">Prioridade</label>
              <select id="priority" value={priority} onChange={(e) => setPriority(e.target.value)}>
                {PRIORITY_OPTIONS.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="dueDate">Prazo (Due date)</label>
              <select id="dueDate" value={dueDate} onChange={(e) => setDueDate(e.target.value)}>
                {DUE_DATE_OPTIONS.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary" disabled={!title.trim()}>
              Salvar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
