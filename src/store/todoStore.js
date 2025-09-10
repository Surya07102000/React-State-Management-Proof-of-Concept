import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'
import { useMemo } from 'react'

// Initial state
const initialState = {
  todos: [
    { id: 1, text: 'Learn Zustand', completed: false },
    { id: 2, text: 'Build Zustand-based todo app', completed: true },
    { id: 3, text: 'Master lightweight state management', completed: false }
  ],
  filter: 'all', // all, active, completed
  loading: false,
  error: null
}

// Create store with Zustand
export const useTodoStore = create(
  devtools(
    persist(
      (set, get) => ({
        // State
        ...initialState,

        // Actions
        addTodo: (text) => {
          set(
            (state) => ({
              todos: [
                ...state.todos,
                {
                  id: Date.now(),
                  text,
                  completed: false
                }
              ]
            }),
            false,
            'addTodo'
          )
        },

        toggleTodo: (id) => {
          set(
            (state) => ({
              todos: state.todos.map(todo =>
                todo.id === id
                  ? { ...todo, completed: !todo.completed }
                  : todo
              )
            }),
            false,
            'toggleTodo'
          )
        },

        deleteTodo: (id) => {
          set(
            (state) => ({
              todos: state.todos.filter(todo => todo.id !== id)
            }),
            false,
            'deleteTodo'
          )
        },

        editTodo: (id, text) => {
          set(
            (state) => ({
              todos: state.todos.map(todo =>
                todo.id === id ? { ...todo, text } : todo
              )
            }),
            false,
            'editTodo'
          )
        },

        clearCompleted: () => {
          set(
            (state) => ({
              todos: state.todos.filter(todo => !todo.completed)
            }),
            false,
            'clearCompleted'
          )
        },

        setFilter: (filter) => {
          set({ filter }, false, 'setFilter')
        },

        toggleAll: () => {
          set(
            (state) => {
              const allCompleted = state.todos.every(todo => todo.completed)
              return {
                todos: state.todos.map(todo => ({
                  ...todo,
                  completed: !allCompleted
                }))
              }
            },
            false,
            'toggleAll'
          )
        },

        // Async operations
        fetchTodos: async () => {
          set({ loading: true, error: null }, false, 'fetchTodos/start')
          
          try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000))
            
            const mockTodos = [
              { id: 1, text: 'Fetched: Learn Zustand', completed: false },
              { id: 2, text: 'Fetched: Build Zustand-based todo app', completed: true },
              { id: 3, text: 'Fetched: Master lightweight state management', completed: false }
            ]
            
            set({ todos: mockTodos, loading: false }, false, 'fetchTodos/success')
          } catch (error) {
            set({ error: error.message, loading: false }, false, 'fetchTodos/error')
          }
        },

        // Computed values (getters)
        getFilteredTodos: () => {
          const { todos, filter } = get()
          switch (filter) {
            case 'active':
              return todos.filter(todo => !todo.completed)
            case 'completed':
              return todos.filter(todo => todo.completed)
            default:
              return todos
          }
        },

        getTodoStats: () => {
          const { todos } = get()
          const total = todos.length
          const completed = todos.filter(todo => todo.completed).length
          const pending = total - completed
          const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0

          return { total, completed, pending, completionRate }
        },

        // Reset store
        reset: () => {
          set(initialState, false, 'reset')
        }
      }),
      {
        name: 'todo-storage', // unique name for localStorage key
        partialize: (state) => ({ todos: state.todos }), // only persist todos
      }
    ),
    {
      name: 'todo-store', // DevTools name
    }
  )
)

// Selectors for better performance
export const useTodos = () => useTodoStore(state => state.todos)
export const useFilter = () => useTodoStore(state => state.filter)
export const useLoading = () => useTodoStore(state => state.loading)
export const useError = () => useTodoStore(state => state.error)

// Memoized selectors to prevent unnecessary re-renders
export const useFilteredTodos = () => {
  const todos = useTodoStore(state => state.todos)
  const filter = useTodoStore(state => state.filter)
  
  return useMemo(() => {
    switch (filter) {
      case 'active':
        return todos.filter(todo => !todo.completed)
      case 'completed':
        return todos.filter(todo => todo.completed)
      default:
        return todos
    }
  }, [todos, filter])
}

export const useTodoStats = () => {
  const todos = useTodoStore(state => state.todos)
  
  return useMemo(() => {
    const total = todos.length
    const completed = todos.filter(todo => todo.completed).length
    const pending = total - completed
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0

    return { total, completed, pending, completionRate }
  }, [todos])
}
