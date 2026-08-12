import React, { useState, useEffect, useMemo } from 'react';
import { useTasks } from './hooks/useTasks';
import Header from './components/Header';
import FilterSidebar from './components/FilterSidebar';
import Board from './components/Board';
import TaskFormPanel from './components/TaskFormPanel';
import TaskDetailPanel from './components/TaskDetailPanel';
import Toast from './components/Toast';

function App() {
  const { tasks, loading, error, addTask, editTask, removeTask, moveTask } = useTasks();

  const [activePanel, setActivePanel] = useState('none'); // 'none', 'form', 'detail'
  const [selectedTask, setSelectedTask] = useState(null);
  const [defaultFormStatus, setDefaultFormStatus] = useState('todo');
  const [toast, setToast] = useState({ message: '', type: '' });

  // View state: 'kanban' | 'list' | 'table'
  const [activeView, setActiveView] = useState('kanban');

  // Filter Sidebar State & Toggle (Default open)
  const [filterSidebarOpen, setFilterSidebarOpen] = useState(true);
  const [filters, setFilters] = useState({
    due_date: [],
    priority: [],
  });

  // Search query
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (error) {
      setToast({ message: error, type: 'error' });
    }
  }, [error]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  const handleOpenForm = (task = null, status = 'todo') => {
    setSelectedTask(task);
    setDefaultFormStatus(status);
    setActivePanel('form');
  };

  const handleOpenDetail = (task) => {
    setSelectedTask(task);
    setActivePanel('detail');
  };

  const handleClosePanel = () => {
    setSelectedTask(null);
    setActivePanel('none');
  };

  const handleSubmitForm = async (taskData) => {
    try {
      if (selectedTask && activePanel === 'form') {
        await editTask(selectedTask.id, taskData);
        showToast('Tarefa atualizada com sucesso!');
      } else {
        await addTask(taskData);
        showToast('Tarefa criada com sucesso!');
      }
      handleClosePanel();
    } catch (err) {
      // Error handled by hook
    }
  };

  const handleDeleteTask = async (id) => {
    if (window.confirm('Tem certeza que deseja excluir esta tarefa?')) {
      try {
        await removeTask(id);
        showToast('Tarefa excluída com sucesso!');
      } catch (err) {
        // Error handled by hook
      }
    }
  };

  // Filter Functions
  const handleFilterChange = (section, selectedArray) => {
    setFilters((prev) => ({ ...prev, [section]: selectedArray }));
  };

  const handleClearSection = (section) => {
    setFilters((prev) => ({ ...prev, [section]: [] }));
  };

  const handleClearAllFilters = () => {
    setFilters({
      due_date: [],
      priority: [],
    });
    setSearchQuery('');
  };

  const activeFilterCount = useMemo(() => {
    return (
      (filters.due_date?.length || 0) +
      (filters.priority?.length || 0)
    );
  }, [filters]);

  // Compute filtered tasks
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      // Text search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle = task.title?.toLowerCase().includes(q);
        const matchDesc = task.description?.toLowerCase().includes(q);
        const matchTag = task.tag?.toLowerCase().includes(q);
        if (!matchTitle && !matchDesc && !matchTag) return false;
      }

      // Filter: Due date
      if (filters.due_date?.length > 0) {
        if (!filters.due_date.includes(task.due_date)) return false;
      }

      // Filter: Priority
      if (filters.priority?.length > 0) {
        if (!filters.priority.includes(task.priority)) return false;
      }

      return true;
    });
  }, [tasks, filters, searchQuery]);

  return (
    <div className="app-container">
      {/* Simple Clean Header */}
      <Header
        activeView={activeView}
        onViewChange={setActiveView}
        filterSidebarOpen={filterSidebarOpen}
        onToggleFilterSidebar={() => setFilterSidebarOpen(!filterSidebarOpen)}
        activeFilterCount={activeFilterCount}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenNewTask={() => handleOpenForm(null, 'todo')}
      />

      {/* Main App Body: Left Filter Sidebar + Central Main Content + Right Task Form Panel */}
      <div className="app-body">
        {/* 1. Left Filter Sidebar (barra-lateral.png) */}
        <FilterSidebar
          allTasks={tasks}
          filters={filters}
          onFilterChange={handleFilterChange}
          onClearSection={handleClearSection}
          onClearAll={handleClearAllFilters}
          isOpen={filterSidebarOpen}
        />

        {/* 2. Central Main Content (Kanban / List / Table) - Squeezes ("sanfona") smoothly when Form Panel opens */}
        <main className="main-content">
          {loading && tasks.length === 0 ? (
            <div className="loading-spinner">Carregando tarefas...</div>
          ) : activeView === 'kanban' ? (
            <Board
              tasks={filteredTasks}
              onEdit={handleOpenForm}
              onDelete={handleDeleteTask}
              onMove={moveTask}
              onOpenNewTask={(status) => handleOpenForm(null, status)}
              onViewDetails={handleOpenDetail}
            />
          ) : activeView === 'list' ? (
            <div className="list-view-container">
              <h3>Visão de Lista ({filteredTasks.length} tarefas)</h3>
              <div className="list-table-wrapper">
                <table className="list-table">
                  <thead>
                    <tr>
                      <th>Título</th>
                      <th>Status</th>
                      <th>Tag</th>
                      <th>Prioridade</th>
                      <th>Prazo</th>
                      <th>Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTasks.map((t) => (
                      <tr key={t.id}>
                        <td className="font-semibold">{t.title}</td>
                        <td>
                          <span className={`status-pill ${t.status}`}>
                            {t.status === 'todo' ? 'A Fazer' : t.status === 'in_progress' ? 'Em Progresso' : 'Concluído'}
                          </span>
                        </td>
                        <td><span className="tag-chip">{t.tag || '-'}</span></td>
                        <td>{t.priority || '-'}</td>
                        <td>{t.due_date || '-'}</td>
                        <td>
                          <button className="btn-icon edit" onClick={() => handleOpenForm(t)}>✏️</button>
                          <button className="btn-icon delete" onClick={() => handleDeleteTask(t.id)}>🗑️</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="table-view-container">
              <h3>Visão de Tabela Completa</h3>
              <p className="view-subtitle">Exibindo {filteredTasks.length} tarefas filtradas</p>
              <div className="list-table-wrapper">
                <table className="list-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Título</th>
                      <th>Descrição</th>
                      <th>Status</th>
                      <th>Tag</th>
                      <th>Prioridade</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTasks.map((t) => (
                      <tr key={t.id}>
                        <td className="text-muted">{t.id.substring(0, 6)}...</td>
                        <td className="font-semibold">{t.title}</td>
                        <td className="text-muted">{t.description || '-'}</td>
                        <td>{t.status}</td>
                        <td>{t.tag}</td>
                        <td>{t.priority}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>

        {/* 3. Right Panel (Form or Detail) */}
        {activePanel === 'form' && (
          <TaskFormPanel
            initialData={selectedTask}
            defaultStatus={defaultFormStatus}
            onSubmit={handleSubmitForm}
            onCancel={handleClosePanel}
          />
        )}
        {activePanel === 'detail' && (
          <TaskDetailPanel
            task={selectedTask}
            onClose={handleClosePanel}
            onEdit={handleOpenForm}
          />
        )}
      </div>

      {/* Toast Notification */}
      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: '', type: '' })}
      />
    </div>
  );
}

export default App;
