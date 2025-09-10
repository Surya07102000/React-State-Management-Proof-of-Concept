import React, { useState } from 'react'
import { Provider, useSelector, useDispatch } from 'react-redux'
import { Plus, Filter, RotateCcw, Download } from 'lucide-react'
import { store } from '../store/store'
import {
  addTodo,
  toggleTodo,
  deleteTodo,
  clearCompleted,
  setFilter,
  toggleAll,
  fetchTodos,
  selectAllTodos,
  selectFilteredTodos,
  selectTodoStats,
  selectLoading,
  selectError
} from '../store/todoSlice'
import TodoItem from './TodoItem'
import TodoStats from './TodoStats'

const TodoForm = () => {
  const [newTodo, setNewTodo] = useState('')
  const dispatch = useDispatch()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (newTodo.trim()) {
      dispatch(addTodo(newTodo))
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
  const dispatch = useDispatch()
  const filter = useSelector(state => state.todos.filter)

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
          onClick={() => dispatch(setFilter(filterOption.key))}
          style={{ margin: '0 0.25rem' }}
        >
          {filterOption.label}
        </button>
      ))}
    </div>
  )
}

const TodoList = () => {
  const dispatch = useDispatch()
  const todos = useSelector(selectFilteredTodos)

  return (
    <ul className="todo-list">
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={(id) => dispatch(toggleTodo(id))}
          onDelete={(id) => dispatch(deleteTodo(id))}
        />
      ))}
    </ul>
  )
}

const TodoActions = () => {
  const dispatch = useDispatch()
  const stats = useSelector(selectTodoStats)
  const loading = useSelector(selectLoading)
  const error = useSelector(selectError)

  return (
    <div style={{ marginTop: '1rem', textAlign: 'center' }}>
      <button
        className="delete-button"
        onClick={() => dispatch(clearCompleted())}
        style={{ background: '#6c757d', marginRight: '0.5rem' }}
        disabled={stats.completed === 0}
      >
        Clear {stats.completed} Completed
      </button>
      
      <button
        className="add-button"
        onClick={() => dispatch(toggleAll())}
        style={{ marginRight: '0.5rem' }}
      >
        Toggle All
      </button>
      
      <button
        className="add-button"
        onClick={() => dispatch(fetchTodos())}
        disabled={loading}
        style={{ background: '#28a745' }}
      >
        <Download size={16} style={{ marginRight: '8px' }} />
        {loading ? 'Loading...' : 'Fetch Todos'}
      </button>
      
      {error && (
        <div style={{ marginTop: '1rem', color: '#dc3545', fontSize: '0.9rem' }}>
          Error: {error}
        </div>
      )}
    </div>
  )
}

const ReduxTodoContent = () => {
  const todos = useSelector(selectAllTodos)
  const stats = useSelector(selectTodoStats)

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

const ReduxTodo = () => {
  return (
    <div className="demo-section">
      <h2 className="demo-title">Redux Toolkit State Management</h2>
      <p className="demo-description">
        Predictable state container using Redux Toolkit with modern Redux patterns, DevTools support, and async thunks.
      </p>

      <Provider store={store}>
        <ReduxTodoContent />
      </Provider>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#f8f9fa', borderRadius: '10px' }}>
        <h4>Implementation Details:</h4>
        <p><strong>Redux Toolkit:</strong> Modern Redux with less boilerplate, built-in best practices, and powerful DevTools.</p>
        <p><strong>createSlice:</strong> Automatically generates actions and reducers with Immer for immutable updates.</p>
        <p><strong>Selectors:</strong> Memoized functions for efficient state access and derived data.</p>
        <p><strong>Async Thunks:</strong> Built-in support for async operations and side effects.</p>
        <p><strong>Benefits:</strong> Predictable state updates, excellent DevTools, time-travel debugging, great for large apps.</p>
        <p><strong>Limitations:</strong> Steeper learning curve, more boilerplate than other solutions, can be overkill for simple apps.</p>
      </div>
    </div>
  )
}

export default ReduxTodo
