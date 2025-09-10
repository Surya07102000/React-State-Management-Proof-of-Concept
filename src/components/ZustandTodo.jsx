import React, { useState } from 'react'
import { Plus, Filter, RotateCcw, Download, Trash2 } from 'lucide-react'
import {
  useTodoStore,
  useTodos,
  useFilteredTodos,
  useTodoStats,
  useLoading,
  useError
} from '../store/todoStore'
import TodoItem from './TodoItem'
import TodoStats from './TodoStats'

const TodoForm = () => {
  const [newTodo, setNewTodo] = useState('')
  const addTodo = useTodoStore(state => state.addTodo)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (newTodo.trim()) {
      addTodo(newTodo)
      setNewTodo('')
    }
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="todo-input"
        placeholder="Add a new todo..."
        value={newTodo}
        onChange={(e) => setNewTodo(e.target.value)}
      />
      <button type="submit" className="add-button">
        <Plus size={20} style={{ marginRight: '8px' }} />
        Add Todo
      </button>
    </form>
  )
}

const TodoFilters = () => {
  const filter = useTodoStore(state => state.filter)
  const setFilter = useTodoStore(state => state.setFilter)

  const filters = [
    { key: 'all', label: 'All' },
    { key: 'active', label: 'Active' },
    { key: 'completed', label: 'Completed' }
  ]

  return (
    <div style={{ marginBottom: '1rem', textAlign: 'center' }}>
      <Filter size={20} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
      {filters.map(filterOption => (
        <button
          key={filterOption.key}
          className={`nav-button ${filter === filterOption.key ? 'active' : ''}`}
          onClick={() => setFilter(filterOption.key)}
          style={{ margin: '0 0.25rem' }}
        >
          {filterOption.label}
        </button>
      ))}
    </div>
  )
}

const TodoList = () => {
  const filteredTodos = useFilteredTodos()
  const toggleTodo = useTodoStore(state => state.toggleTodo)
  const deleteTodo = useTodoStore(state => state.deleteTodo)

  return (
    <ul className="todo-list">
      {filteredTodos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
        />
      ))}
    </ul>
  )
}

const TodoActions = () => {
  const stats = useTodoStats()
  const loading = useLoading()
  const error = useError()
  const clearCompleted = useTodoStore(state => state.clearCompleted)
  const toggleAll = useTodoStore(state => state.toggleAll)
  const fetchTodos = useTodoStore(state => state.fetchTodos)
  const reset = useTodoStore(state => state.reset)

  return (
    <div style={{ marginTop: '1rem', textAlign: 'center' }}>
      <button
        className="delete-button"
        onClick={clearCompleted}
        style={{ background: '#6c757d', marginRight: '0.5rem' }}
        disabled={stats.completed === 0}
      >
        Clear {stats.completed} Completed
      </button>
      
      <button
        className="add-button"
        onClick={toggleAll}
        style={{ marginRight: '0.5rem' }}
      >
        Toggle All
      </button>
      
      <button
        className="add-button"
        onClick={fetchTodos}
        disabled={loading}
        style={{ background: '#28a745', marginRight: '0.5rem' }}
      >
        <Download size={16} style={{ marginRight: '8px' }} />
        {loading ? 'Loading...' : 'Fetch Todos'}
      </button>
      
      <button
        className="delete-button"
        onClick={reset}
        style={{ background: '#dc3545' }}
      >
        <Trash2 size={16} style={{ marginRight: '8px' }} />
        Reset
      </button>
      
      {error && (
        <div style={{ marginTop: '1rem', color: '#dc3545', fontSize: '0.9rem' }}>
          Error: {error}
        </div>
      )}
    </div>
  )
}

const ZustandTodo = () => {
  const todos = useTodos()
  const stats = useTodoStats()

  return (
    <div className="demo-section">
      <h2 className="demo-title">Zustand State Management</h2>
      <p className="demo-description">
        Lightweight, unopinionated state management with minimal boilerplate, built-in persistence, and DevTools support.
      </p>

      <div className="todo-app">
        <TodoForm />
        <TodoFilters />
        <TodoList />
        <TodoActions />
        <TodoStats todos={todos} />
      </div>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#f8f9fa', borderRadius: '10px' }}>
        <h4>Implementation Details:</h4>
        <p><strong>Zustand:</strong> Small, fast, and scalable state management with minimal boilerplate.</p>
        <p><strong>Store Creation:</strong> Simple function-based store creation with built-in middleware support.</p>
        <p><strong>Selective Subscriptions:</strong> Components only re-render when subscribed state changes.</p>
        <p><strong>Persistence:</strong> Built-in localStorage persistence with customizable serialization.</p>
        <p><strong>DevTools:</strong> Redux DevTools integration for debugging and time-travel.</p>
        <p><strong>Benefits:</strong> Minimal boilerplate, excellent TypeScript support, great performance, easy to learn.</p>
        <p><strong>Limitations:</strong> Smaller ecosystem than Redux, less opinionated structure, newer library.</p>
      </div>
    </div>
  )
}

export default ZustandTodo
