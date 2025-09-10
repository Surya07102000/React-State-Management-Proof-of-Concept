import React, { createContext, useContext, useReducer, useMemo, useCallback } from 'react'

// Initial state
const initialState = {
  todos: [
    { id: 1, text: 'Learn React Context API', completed: false },
    { id: 2, text: 'Build context-based todo app', completed: true },
    { id: 3, text: 'Master global state management', completed: false }
  ],
  filter: 'all' // all, active, completed
}

// Action types
export const TODO_ACTIONS = {
  ADD_TODO: 'ADD_TODO',
  TOGGLE_TODO: 'TOGGLE_TODO',
  DELETE_TODO: 'DELETE_TODO',
  CLEAR_COMPLETED: 'CLEAR_COMPLETED',
  SET_FILTER: 'SET_FILTER',
  EDIT_TODO: 'EDIT_TODO'
}

// Reducer function
const todoReducer = (state, action) => {
  switch (action.type) {
    case TODO_ACTIONS.ADD_TODO:
      return {
        ...state,
        todos: [...state.todos, {
          id: Date.now(),
          text: action.payload,
          completed: false
        }]
      }
    
    case TODO_ACTIONS.TOGGLE_TODO:
      return {
        ...state,
        todos: state.todos.map(todo =>
          todo.id === action.payload
            ? { ...todo, completed: !todo.completed }
            : todo
        )
      }
    
    case TODO_ACTIONS.DELETE_TODO:
      return {
        ...state,
        todos: state.todos.filter(todo => todo.id !== action.payload)
      }
    
    case TODO_ACTIONS.CLEAR_COMPLETED:
      return {
        ...state,
        todos: state.todos.filter(todo => !todo.completed)
      }
    
    case TODO_ACTIONS.SET_FILTER:
      return {
        ...state,
        filter: action.payload
      }
    
    case TODO_ACTIONS.EDIT_TODO:
      return {
        ...state,
        todos: state.todos.map(todo =>
          todo.id === action.payload.id
            ? { ...todo, text: action.payload.text }
            : todo
        )
      }
    
    default:
      return state
  }
}

// Create context
const TodoContext = createContext()

// Provider component
export const TodoProvider = ({ children }) => {
  const [state, dispatch] = useReducer(todoReducer, initialState)

  // Action creators with useCallback for performance
  const addTodo = useCallback((text) => {
    dispatch({ type: TODO_ACTIONS.ADD_TODO, payload: text })
  }, [dispatch])

  const toggleTodo = useCallback((id) => {
    dispatch({ type: TODO_ACTIONS.TOGGLE_TODO, payload: id })
  }, [dispatch])

  const deleteTodo = useCallback((id) => {
    dispatch({ type: TODO_ACTIONS.DELETE_TODO, payload: id })
  }, [dispatch])

  const clearCompleted = useCallback(() => {
    dispatch({ type: TODO_ACTIONS.CLEAR_COMPLETED })
  }, [dispatch])

  const setFilter = useCallback((filter) => {
    dispatch({ type: TODO_ACTIONS.SET_FILTER, payload: filter })
  }, [dispatch])

  const editTodo = useCallback((id, text) => {
    dispatch({ type: TODO_ACTIONS.EDIT_TODO, payload: { id, text } })
  }, [dispatch])

  // Computed values with memoization
  const filteredTodos = useMemo(() => {
    switch (state.filter) {
      case 'active':
        return state.todos.filter(todo => !todo.completed)
      case 'completed':
        return state.todos.filter(todo => todo.completed)
      default:
        return state.todos
    }
  }, [state.todos, state.filter])

  const todoStats = useMemo(() => {
    const total = state.todos.length
    const completed = state.todos.filter(todo => todo.completed).length
    const pending = total - completed
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0

    return { total, completed, pending, completionRate }
  }, [state.todos])

  const value = useMemo(() => ({
    // State
    todos: state.todos,
    filteredTodos,
    filter: state.filter,
    stats: todoStats,
    
    // Actions
    addTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted,
    setFilter,
    editTodo
  }), [state.todos, state.filter, filteredTodos, todoStats, addTodo, toggleTodo, deleteTodo, clearCompleted, setFilter, editTodo])

  return (
    <TodoContext.Provider value={value}>
      {children}
    </TodoContext.Provider>
  )
}

// Custom hook to use the context
export const useTodo = () => {
  const context = useContext(TodoContext)
  if (!context) {
    throw new Error('useTodo must be used within a TodoProvider')
  }
  return context
}

export default TodoContext
