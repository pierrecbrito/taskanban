package main

import (
	"log"
	"net/http"
)

func corsMiddleware(next http.HandlerFunc) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Access-Control-Allow-Origin", "*")
		w.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
		w.Header().Set("Access-Control-Allow-Headers", "Content-Type")

		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusNoContent)
			return
		}

		next(w, r)
	}
}

func main() {
	store := NewTaskStore("tasks.json")
	handler := &TaskHandler{store: store}

	mux := http.NewServeMux()
	
	mux.HandleFunc("/tasks", corsMiddleware(handler.HandleTasks))
	mux.HandleFunc("/tasks/", corsMiddleware(func(w http.ResponseWriter, r *http.Request) {
		if r.URL.Path == "/tasks/" {
			handler.HandleTasks(w, r)
		} else {
			handler.HandleTask(w, r)
		}
	}))

	log.Println("Server listening on :8080")
	if err := http.ListenAndServe(":8080", mux); err != nil {
		log.Fatalf("Server error: %v", err)
	}
}
