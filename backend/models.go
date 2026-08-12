package main

import (
	"errors"
	"time"
)

type Task struct {
	ID          string    `json:"id"`
	Title       string    `json:"title"`
	Description string    `json:"description"`
	Status      string    `json:"status"` // "todo", "in_progress", "done"
	Tag         string    `json:"tag"`      // e.g. "Design de UI", "Pesquisa UX", "Marketing"
	Priority    string    `json:"priority"` // "Alta", "Média", "Baixa"
	DueDate     string    `json:"due_date"` // "Hoje", "Amanhã", "Em 2 dias"
	CreatedAt   time.Time `json:"created_at"`
	UpdatedAt   time.Time `json:"updated_at"`
}

func (t *Task) Validate() error {
	if t.Title == "" {
		return errors.New("title is required")
	}
	if t.Status != "todo" && t.Status != "in_progress" && t.Status != "done" {
		return errors.New("invalid status")
	}
	return nil
}
