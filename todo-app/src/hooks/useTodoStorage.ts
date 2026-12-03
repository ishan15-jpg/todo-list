import { useState, useEffect, useCallback } from 'react'
import type { Todo, TodoList } from '../types'

const STORAGE_KEY = 'todos'

function loadTodos(): TodoList {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      return JSON.parse(stored) as TodoList
    }
  } catch {
    // Ignore parse errors, return empty array
  }
  return []
}

function saveTodos(todos: TodoList): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  } catch (error) {
    if (error instanceof DOMException && error.name === 'QuotaExceededError') {
      throw new Error('LocalStorage quota exceeded. Please delete some todos.')
    }
    throw error
  }
}

export function useTodoStorage() {
  const [todos, setTodos] = useState<TodoList>(() => loadTodos())

  useEffect(() => {
    saveTodos(todos)
  }, [todos])

  const addTodo = useCallback((text: string) => {
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text,
      completed: false,
      createdAt: Date.now(),
    }
    setTodos((prev) => [newTodo, ...prev])
  }, [])

  const toggleTodo = useCallback((id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }, [])

  const deleteCompletedTodos = useCallback(() => {
    setTodos((prev) => prev.filter((todo) => !todo.completed))
  }, [])

  return {
    todos,
    addTodo,
    toggleTodo,
    deleteCompletedTodos,
  }
}