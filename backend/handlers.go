package main

import (
	"encoding/json"
	"net/http"
	"strings"
	"time"

	"github.com/google/uuid"
)

type TaskHandler struct {
	store *TaskStore
}

func (h *TaskHandler) HandleTasks(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	switch r.Method {
	case http.MethodGet:
		tasks := h.store.GetAll()
		json.NewEncoder(w).Encode(tasks)
	case http.MethodPost:
		var task Task
		if err := json.NewDecoder(r.Body).Decode(&task); err != nil {
			http.Error(w, err.Error(), http.StatusBadRequest)
			return
		}

		task.ID = uuid.New().String()
		if task.Status == "" {
			task.Status = "todo"
		}
		if task.Tag == "" {
			task.Tag = "Design de UI"
		}
		if task.Priority == "" {
			task.Priority = "Média"
		}
		if task.DueDate == "" {
			task.DueDate = "Hoje"
		}

		if err := task.Validate(); err != nil {
			http.Error(w, err.Error(), http.StatusBadRequest)
			return
		}

		now := time.Now()
		task.CreatedAt = now
		task.UpdatedAt = now

		createdTask := h.store.Create(task)
		w.WriteHeader(http.StatusCreated)
		json.NewEncoder(w).Encode(createdTask)
	default:
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
	}
}

func (h *TaskHandler) HandleTask(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")

	parts := strings.Split(r.URL.Path, "/")
	if len(parts) < 3 || parts[2] == "" {
		http.Error(w, "Missing task ID", http.StatusBadRequest)
		return
	}
	id := parts[2]

	switch r.Method {
	case http.MethodGet:
		task, exists := h.store.GetByID(id)
		if !exists {
			http.Error(w, "Task not found", http.StatusNotFound)
			return
		}
		json.NewEncoder(w).Encode(task)
	case http.MethodPut:
		var task Task
		if err := json.NewDecoder(r.Body).Decode(&task); err != nil {
			http.Error(w, err.Error(), http.StatusBadRequest)
			return
		}

		existingTask, exists := h.store.GetByID(id)
		if !exists {
			http.Error(w, "Task not found", http.StatusNotFound)
			return
		}

		task.ID = existingTask.ID
		task.CreatedAt = existingTask.CreatedAt
		task.UpdatedAt = time.Now()

		if task.Tag == "" {
			task.Tag = existingTask.Tag
		}
		if task.Priority == "" {
			task.Priority = existingTask.Priority
		}
		if task.DueDate == "" {
			task.DueDate = existingTask.DueDate
		}

		if err := task.Validate(); err != nil {
			http.Error(w, err.Error(), http.StatusBadRequest)
			return
		}

		updatedTask, _ := h.store.Update(id, task)
		json.NewEncoder(w).Encode(updatedTask)
	case http.MethodDelete:
		if success := h.store.Delete(id); !success {
			http.Error(w, "Task not found", http.StatusNotFound)
			return
		}
		w.WriteHeader(http.StatusNoContent)
	default:
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
	}
}
