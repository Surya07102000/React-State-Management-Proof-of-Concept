import React, { useState } from 'react'
import { Plus, Filter } from 'lucide-react'
import { TodoProvider, useTodo } from '../context/TodoContext'
import TodoItem from './TodoItem'
import TodoStats from './TodoStats'

const TodoForm = () => {
  const [newTodo, setNewTodo] = useState('')
  const { addTodo } = useTodo()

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
  const { filter, setFilter } = useTodo()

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
  const { filteredTodos, toggleTodo, deleteTodo } = useTodo()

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
  const { clearCompleted, stats } = useTodo()

  if (stats.completed === 0) return null

  return (
    <div style={{ marginTop: '1rem', textAlign: 'center' }}>
      <button
        className="delete-button"
        onClick={clearCompleted}
        style={{ background: '#6c757d' }}
      >
        Clear {stats.completed} Completed
      </button>
    </div>
  )
}

const ContextTodoContent = () => {
  const { todos, stats } = useTodo()

  return (
    <div className="todo-app">
      <TodoForm />
      <TodoFilters />
      <TodoList />
      <TodoActions />
      <TodoStats todos={todos} />
    </div>
  )
}

const ContextTodo = () => {
  return (
    <div className="demo-section">
      <h2 className="demo-title">Context API State Management</h2>
      <p className="demo-description">
        Global state management using React's built-in Context API with useReducer for complex state logic.
      </p>

      <TodoProvider>
        <ContextTodoContent />
      </TodoProvider>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#f8f9fa', borderRadius: '10px' }}>
        <h4>Implementation Details:</h4>
        <p><strong>Context API:</strong> Built-in React solution for sharing state across components without prop drilling.</p>
        <p><strong>useReducer:</strong> Manages complex state logic with predictable state updates through actions.</p>
        <p><strong>Custom Hook:</strong> useTodo hook provides a clean API for consuming context values.</p>
        <p><strong>Benefits:</strong> No external dependencies, built into React, good for medium-sized applications.</p>
        <p><strong>Limitations:</strong> Can cause unnecessary re-renders, no built-in dev tools, can become complex with multiple contexts.</p>
      </div>
    </div>
  )
}

export default ContextTodo
