package main

import (
	"bytes"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"
)

func TestHandlers(t *testing.T) {
	store := NewTaskStore("")
	handler := &TaskHandler{store: store}

	// Helper to make request
	makeRequest := func(method, path string, body interface{}) *httptest.ResponseRecorder {
		var reqBody *bytes.Buffer
		if body != nil {
			b, _ := json.Marshal(body)
			reqBody = bytes.NewBuffer(b)
		} else {
			reqBody = bytes.NewBuffer([]byte{})
		}
		req := httptest.NewRequest(method, path, reqBody)
		rr := httptest.NewRecorder()

		if path == "/tasks" {
			handler.HandleTasks(rr, req)
		} else {
			handler.HandleTask(rr, req)
		}
		return rr
	}

	t.Run("List empty", func(t *testing.T) {
		rr := makeRequest(http.MethodGet, "/tasks", nil)
		if rr.Code != http.StatusOK {
			t.Errorf("expected %d, got %d", http.StatusOK, rr.Code)
		}
	})

	t.Run("Create task", func(t *testing.T) {
		rr := makeRequest(http.MethodPost, "/tasks", map[string]string{"title": "Test Task"})
		if rr.Code != http.StatusCreated {
			t.Errorf("expected %d, got %d", http.StatusCreated, rr.Code)
		}
		var task Task
		json.NewDecoder(rr.Body).Decode(&task)
		if task.Title != "Test Task" || task.Status != "todo" {
			t.Errorf("unexpected task fields: %+v", task)
		}
	})

	t.Run("Create without title", func(t *testing.T) {
		rr := makeRequest(http.MethodPost, "/tasks", map[string]string{"description": "No title"})
		if rr.Code != http.StatusBadRequest {
			t.Errorf("expected %d, got %d", http.StatusBadRequest, rr.Code)
		}
	})

	t.Run("Get by ID", func(t *testing.T) {
		rrCreate := makeRequest(http.MethodPost, "/tasks", map[string]string{"title": "Task 1"})
		var task Task
		json.NewDecoder(rrCreate.Body).Decode(&task)

		rrGet := makeRequest(http.MethodGet, "/tasks/"+task.ID, nil)
		if rrGet.Code != http.StatusOK {
			t.Errorf("expected %d, got %d", http.StatusOK, rrGet.Code)
		}
	})

	t.Run("Update task", func(t *testing.T) {
		rrCreate := makeRequest(http.MethodPost, "/tasks", map[string]string{"title": "Task 2"})
		var task Task
		json.NewDecoder(rrCreate.Body).Decode(&task)

		task.Status = "in_progress"
		rrUpdate := makeRequest(http.MethodPut, "/tasks/"+task.ID, task)
		if rrUpdate.Code != http.StatusOK {
			t.Errorf("expected %d, got %d", http.StatusOK, rrUpdate.Code)
		}
	})

	t.Run("Update with invalid status", func(t *testing.T) {
		rrCreate := makeRequest(http.MethodPost, "/tasks", map[string]string{"title": "Task 3"})
		var task Task
		json.NewDecoder(rrCreate.Body).Decode(&task)

		task.Status = "invalid_status"
		rrUpdate := makeRequest(http.MethodPut, "/tasks/"+task.ID, task)
		if rrUpdate.Code != http.StatusBadRequest {
			t.Errorf("expected %d, got %d", http.StatusBadRequest, rrUpdate.Code)
		}
	})

	t.Run("Delete task", func(t *testing.T) {
		rrCreate := makeRequest(http.MethodPost, "/tasks", map[string]string{"title": "Task 4"})
		var task Task
		json.NewDecoder(rrCreate.Body).Decode(&task)

		rrDelete := makeRequest(http.MethodDelete, "/tasks/"+task.ID, nil)
		if rrDelete.Code != http.StatusNoContent {
			t.Errorf("expected %d, got %d", http.StatusNoContent, rrDelete.Code)
		}
	})

	t.Run("Get deleted", func(t *testing.T) {
		rrGet := makeRequest(http.MethodGet, "/tasks/nonexistent-id", nil)
		if rrGet.Code != http.StatusNotFound {
			t.Errorf("expected %d, got %d", http.StatusNotFound, rrGet.Code)
		}
	})
}
