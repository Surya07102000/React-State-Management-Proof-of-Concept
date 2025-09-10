import React, { useState, useReducer } from 'react'
import { Plus } from 'lucide-react'
import TodoItem from './TodoItem'
import TodoStats from './TodoStats'

// Initial state for todos
const initialTodos = [
  { id: 1, text: 'Learn React hooks', completed: false },
  { id: 2, text: 'Build a todo app', completed: true },
  { id: 3, text: 'Master state management', completed: false }
]

// Reducer function for managing todos
const todoReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TODO':
      return [...state, {
        id: Date.now(),
        text: action.payload,
        completed: false
      }]
    case 'TOGGLE_TODO':
      return state.map(todo =>
        todo.id === action.payload
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    case 'DELETE_TODO':
      return state.filter(todo => todo.id !== action.payload)
    case 'CLEAR_COMPLETED':
      return state.filter(todo => !todo.completed)
    default:
      return state
  }
}

const LocalStateTodo = () => {
  const [activeDemo, setActiveDemo] = useState('useState')
  
  // useState implementation
  const [todos, setTodos] = useState(initialTodos)
  const [newTodo, setNewTodo] = useState('')

  const addTodo = () => {
    if (newTodo.trim()) {
      setTodos([...todos, {
        id: Date.now(),
        text: newTodo,
        completed: false
      }])
      setNewTodo('')
    }
  }

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  // useReducer implementation
  const [reducerTodos, dispatch] = useReducer(todoReducer, initialTodos)
  const [reducerNewTodo, setReducerNewTodo] = useState('')

  const addTodoReducer = () => {
    if (reducerNewTodo.trim()) {
      dispatch({ type: 'ADD_TODO', payload: reducerNewTodo })
      setReducerNewTodo('')
    }
  }

  const toggleTodoReducer = (id) => {
    dispatch({ type: 'TOGGLE_TODO', payload: id })
  }

  const deleteTodoReducer = (id) => {
    dispatch({ type: 'DELETE_TODO', payload: id })
  }

  const clearCompleted = () => {
    dispatch({ type: 'CLEAR_COMPLETED' })
  }

  const currentTodos = activeDemo === 'useState' ? todos : reducerTodos
  const currentNewTodo = activeDemo === 'useState' ? newTodo : reducerNewTodo
  const setCurrentNewTodo = activeDemo === 'useState' ? setNewTodo : setReducerNewTodo
  const addTodoHandler = activeDemo === 'useState' ? addTodo : addTodoReducer
  const toggleTodoHandler = activeDemo === 'useState' ? toggleTodo : toggleTodoReducer
  const deleteTodoHandler = activeDemo === 'useState' ? deleteTodo : deleteTodoReducer

  return (
    <div className="demo-section">
      <h2 className="demo-title">Local State Management</h2>
      <p className="demo-description">
        Managing component state using React hooks - useState for simple state and useReducer for complex state logic.
      </p>

      <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
        <button
          className={`nav-button ${activeDemo === 'useState' ? 'active' : ''}`}
          onClick={() => setActiveDemo('useState')}
          style={{ marginRight: '1rem' }}
        >
          useState Demo
        </button>
        <button
          className={`nav-button ${activeDemo === 'useReducer' ? 'active' : ''}`}
          onClick={() => setActiveDemo('useReducer')}
        >
          useReducer Demo
        </button>
      </div>

      <div className="todo-app">
        <div className="todo-form">
          <input
            type="text"
            className="todo-input"
            placeholder="Add a new todo..."
            value={currentNewTodo}
            onChange={(e) => setCurrentNewTodo(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addTodoHandler()}
          />
          <button className="add-button" onClick={addTodoHandler}>
            <Plus size={20} style={{ marginRight: '8px' }} />
            Add Todo
          </button>
        </div>

        {activeDemo === 'useReducer' && (
          <div style={{ marginBottom: '1rem', textAlign: 'center' }}>
            <button
              className="delete-button"
              onClick={clearCompleted}
              style={{ background: '#6c757d' }}
            >
              Clear Completed
            </button>
          </div>
        )}

        <ul className="todo-list">
          {currentTodos.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={toggleTodoHandler}
              onDelete={deleteTodoHandler}
            />
          ))}
        </ul>

        <TodoStats todos={currentTodos} />

        <div style={{ marginTop: '2rem', padding: '1rem', background: '#f8f9fa', borderRadius: '10px' }}>
          <h4>Implementation Details:</h4>
          <p><strong>useState:</strong> Simple state management with individual state variables and setter functions.</p>
          <p><strong>useReducer:</strong> Complex state logic with a reducer function that handles multiple action types.</p>
          <p><strong>Benefits:</strong> No external dependencies, simple to understand, good for component-level state.</p>
          <p><strong>Limitations:</strong> State doesn't persist across components, can become complex with nested state.</p>
        </div>
      </div>
    </div>
  )
}

export default LocalStateTodo
