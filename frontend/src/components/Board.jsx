import React from 'react';
import Column from './Column';

export default function Board({ tasks, onEdit, onDelete, onMove, onOpenNewTask, onViewDetails }) {
  const columns = [
    { id: 'todo', title: 'To do', status: 'todo', color: '#6366f1' },
    { id: 'in_progress', title: 'In progress', status: 'in_progress', color: '#f59e0b' },
    { id: 'done', title: 'Done / Review', status: 'done', color: '#10b981' },
  ];

  const getTasksByStatus = (status) => {
    return tasks.filter((task) => task.status === status);
  };

  return (
    <div className="board">
      {columns.map((col) => (
        <Column
          key={col.id}
          title={col.title}
          status={col.status}
          color={col.color}
          tasks={getTasksByStatus(col.status)}
          onEdit={onEdit}
          onDelete={onDelete}
          onMove={onMove}
          onOpenNewTask={onOpenNewTask}
          onViewDetails={onViewDetails}
        />
      ))}
    </div>
  );
}
