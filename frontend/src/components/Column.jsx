import React, { useState } from 'react';
import TaskCard from './TaskCard';

export default function Column({ title, status, tasks, onEdit, onDelete, onMove, color, onOpenNewTask, onViewDetails }) {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const taskId = e.dataTransfer.getData('text/plain');
    if (taskId) {
      onMove(taskId, status);
    }
  };

  return (
    <div
      className={`column ${isDragOver ? 'drag-over' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div className="column-header">
        <div className="column-header-left">
          <h2 className="column-title">{title}</h2>
          <span className="task-count-badge">{tasks.length}</span>
        </div>
        <button
          className="column-add-btn"
          onClick={() => onOpenNewTask(status)}
          title={`Adicionar tarefa em ${title}`}
        >
          +
        </button>
      </div>

      <div className="column-content">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onEdit={onEdit}
            onDelete={onDelete}
            onMove={onMove}
            onViewDetails={onViewDetails}
          />
        ))}
        {tasks.length === 0 && (
          <div className="empty-column-message">
            Nenhuma tarefa nesta coluna
          </div>
        )}
      </div>
    </div>
  );
}
