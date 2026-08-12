package main

import (
	"encoding/json"
	"os"
	"sync"
	"time"
)

type TaskStore struct {
	mu       sync.RWMutex
	tasks    map[string]Task
	filePath string
}

func NewTaskStore(filePath string) *TaskStore {
	store := &TaskStore{
		tasks:    make(map[string]Task),
		filePath: filePath,
	}
	store.load()
	if len(store.tasks) == 0 {
		store.seedSampleData()
	}
	return store
}

func (s *TaskStore) load() {
	if s.filePath == "" {
		return
	}
	data, err := os.ReadFile(s.filePath)
	if err == nil && len(data) > 0 {
		json.Unmarshal(data, &s.tasks)
	}
}

func (s *TaskStore) save() {
	if s.filePath == "" {
		return
	}
	data, err := json.MarshalIndent(s.tasks, "", "  ")
	if err == nil {
		os.WriteFile(s.filePath, data, 0644)
	}
}

func (s *TaskStore) seedSampleData() {
	now := time.Now()
	sampleTasks := []Task{
		{
			ID:          "1",
			Title:       "Reescrever títulos dos cartões",
			Description: "Recebemos atualizações do cliente com os títulos e descrições dos cartões.",
			Status:      "todo",
			Tag:         "Design de UI",
			Priority:    "Alta",
			DueDate:     "Hoje",
			CreatedAt:   now.Add(-2 * 24 * time.Hour),
			UpdatedAt:   now,
		},
		{
			ID:          "2",
			Title:       "Estrutura de navegação do app mobile",
			Description: "Definir fluxos de usuário primários e secundários para o onboarding do iOS.",
			Status:      "todo",
			Tag:         "Design de UI",
			Priority:    "Média",
			DueDate:     "Hoje",
			CreatedAt:   now.Add(-1 * 24 * time.Hour),
			UpdatedAt:   now,
		},
		{
			ID:          "3",
			Title:       "Revisão de redação da landing page",
			Description: "Finalizar propostas de valor e texto do botão CTA.",
			Status:      "todo",
			Tag:         "Redação",
			Priority:    "Baixa",
			DueDate:     "Amanhã",
			CreatedAt:   now.Add(-3 * 24 * time.Hour),
			UpdatedAt:   now,
		},
		{
			ID:          "4",
			Title:       "Tokens de Cor do Design System",
			Description: "Configurar propriedades customizadas HSL para temas escuros.",
			Status:      "todo",
			Tag:         "Design de UI",
			Priority:    "Média",
			DueDate:     "Hoje",
			CreatedAt:   now,
			UpdatedAt:   now,
		},
		{
			ID:          "5",
			Title:       "Ordenação do carrinho [2ª tentativa]",
			Description: "Reordenar itens com base no feedback da pesquisa com usuários da sprint 12.",
			Status:      "in_progress",
			Tag:         "Pesquisa UX",
			Priority:    "Alta",
			DueDate:     "Hoje",
			CreatedAt:   now.Add(-4 * 24 * time.Hour),
			UpdatedAt:   now,
		},
		{
			ID:          "6",
			Title:       "Landing page sobre evento futuro + Anúncio de app",
			Description: "Preparar gráficos da seção hero e elementos 3D interativos.",
			Status:      "in_progress",
			Tag:         "Design Web",
			Priority:    "Média",
			DueDate:     "Amanhã",
			CreatedAt:   now.Add(-5 * 24 * time.Hour),
			UpdatedAt:   now,
		},
		{
			ID:          "7",
			Title:       "Motion Ads para Tiktok, Facebook e Instagram",
			Description: "Exportar clipes de vídeo de 15s com sobreposições de áudio da marca.",
			Status:      "done",
			Tag:         "Marketing",
			Priority:    "Média",
			DueDate:     "Em 2 dias",
			CreatedAt:   now.Add(-6 * 24 * time.Hour),
			UpdatedAt:   now,
		},
		{
			ID:          "8",
			Title:       "Animação 3D do mascote 9k",
			Description: "Rigging e renderização de animações idle de personagem 3D.",
			Status:      "done",
			Tag:         "Design 3D",
			Priority:    "Alta",
			DueDate:     "Em 2 dias",
			CreatedAt:   now.Add(-7 * 24 * time.Hour),
			UpdatedAt:   now,
		},
		{
			ID:          "9",
			Title:       "Relatório de análise de concorrência",
			Description: "Benchmarking das principais funcionalidades de apps de jogos no Q3.",
			Status:      "done",
			Tag:         "Pesquisa UX",
			Priority:    "Média",
			DueDate:     "Amanhã",
			CreatedAt:   now.Add(-8 * 24 * time.Hour),
			UpdatedAt:   now,
		},
		{
			ID:          "10",
			Title:       "Síntese da pesquisa de feedback do usuário",
			Description: "Compilar transcrições de interviews em itens de ação.",
			Status:      "done",
			Tag:         "Pesquisa UX",
			Priority:    "Média",
			DueDate:     "Hoje",
			CreatedAt:   now.Add(-9 * 24 * time.Hour),
			UpdatedAt:   now,
		},
		{
			ID:          "11",
			Title:       "Auditoria de segurança e implementação OAuth",
			Description: "Garantir que a expiração de token e fluxo de refresh sigam as diretrizes.",
			Status:      "done",
			Tag:         "Desenvolvimento",
			Priority:    "Baixa",
			DueDate:     "Em 2 dias",
			CreatedAt:   now.Add(-10 * 24 * time.Hour),
			UpdatedAt:   now,
		},
	}

	for _, task := range sampleTasks {
		s.tasks[task.ID] = task
	}
	s.save()
}

func (s *TaskStore) GetAll() []Task {
	s.mu.RLock()
	defer s.mu.RUnlock()
	tasks := make([]Task, 0, len(s.tasks))
	for _, t := range s.tasks {
		tasks = append(tasks, t)
	}
	return tasks
}

func (s *TaskStore) GetByID(id string) (Task, bool) {
	s.mu.RLock()
	defer s.mu.RUnlock()
	task, exists := s.tasks[id]
	return task, exists
}

func (s *TaskStore) Create(task Task) Task {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.tasks[task.ID] = task
	s.save()
	return task
}

func (s *TaskStore) Update(id string, task Task) (Task, bool) {
	s.mu.Lock()
	defer s.mu.Unlock()
	if _, exists := s.tasks[id]; !exists {
		return Task{}, false
	}
	s.tasks[id] = task
	s.save()
	return task, true
}

func (s *TaskStore) Delete(id string) bool {
	s.mu.Lock()
	defer s.mu.Unlock()
	if _, exists := s.tasks[id]; !exists {
		return false
	}
	delete(s.tasks, id)
	s.save()
	return true
}
