import { createSlice, createSelector } from '@reduxjs/toolkit'

// Initial state
const initialState = {
  todos: [
    { id: 1, text: 'Learn Redux Toolkit', completed: false },
    { id: 2, text: 'Build Redux-based todo app', completed: true },
    { id: 3, text: 'Master Redux DevTools', completed: false }
  ],
  filter: 'all', // all, active, completed
  loading: false,
  error: null
}

// Create slice
const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: (state, action) => {
      state.todos.push({
        id: Date.now(),
        text: action.payload,
        completed: false
      })
    },
    
    toggleTodo: (state, action) => {
      const todo = state.todos.find(todo => todo.id === action.payload)
      if (todo) {
        todo.completed = !todo.completed
      }
    },
    
    deleteTodo: (state, action) => {
      state.todos = state.todos.filter(todo => todo.id !== action.payload)
    },
    
    editTodo: (state, action) => {
      const todo = state.todos.find(todo => todo.id === action.payload.id)
      if (todo) {
        todo.text = action.payload.text
      }
    },
    
    clearCompleted: (state) => {
      state.todos = state.todos.filter(todo => !todo.completed)
    },
    
    setFilter: (state, action) => {
      state.filter = action.payload
    },
    
    setLoading: (state, action) => {
      state.loading = action.payload
    },
    
    setError: (state, action) => {
      state.error = action.payload
    },
    
    // Bulk operations
    toggleAll: (state) => {
      const allCompleted = state.todos.every(todo => todo.completed)
      state.todos.forEach(todo => {
        todo.completed = !allCompleted
      })
    },
    
    // Simulate async operation
    loadTodos: (state) => {
      state.loading = true
      state.error = null
    },
    
    loadTodosSuccess: (state, action) => {
      state.loading = false
      state.todos = action.payload
    },
    
    loadTodosFailure: (state, action) => {
      state.loading = false
      state.error = action.payload
    }
  }
})

// Export actions
export const {
  addTodo,
  toggleTodo,
  deleteTodo,
  editTodo,
  clearCompleted,
  setFilter,
  setLoading,
  setError,
  toggleAll,
  loadTodos,
  loadTodosSuccess,
  loadTodosFailure
} = todoSlice.actions

// Selectors
export const selectAllTodos = (state) => state.todos.todos
export const selectFilter = (state) => state.todos.filter
export const selectLoading = (state) => state.todos.loading
export const selectError = (state) => state.todos.error

export const selectFilteredTodos = createSelector(
  [selectAllTodos, selectFilter],
  (todos, filter) => {
    switch (filter) {
      case 'active':
        return todos.filter(todo => !todo.completed)
      case 'completed':
        return todos.filter(todo => todo.completed)
      default:
        return todos
    }
  }
)

export const selectTodoStats = createSelector(
  [selectAllTodos],
  (todos) => {
    const total = todos.length
    const completed = todos.filter(todo => todo.completed).length
    const pending = total - completed
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0

    return { total, completed, pending, completionRate }
  }
)

// Async thunk example
export const fetchTodos = () => async (dispatch) => {
  dispatch(loadTodos())
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    const mockTodos = [
      { id: 1, text: 'Fetched: Learn Redux Toolkit', completed: false },
      { id: 2, text: 'Fetched: Build Redux-based todo app', completed: true },
      { id: 3, text: 'Fetched: Master Redux DevTools', completed: false }
    ]
    dispatch(loadTodosSuccess(mockTodos))
  } catch (error) {
    dispatch(loadTodosFailure(error.message))
  }
}

export default todoSlice.reducer
