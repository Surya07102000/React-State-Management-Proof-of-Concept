import React from 'react'
import { Trash2 } from 'lucide-react'

const TodoItem = ({ todo, onToggle, onDelete }) => {
  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        className="todo-checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      <span className="todo-text">{todo.text}</span>
      <button
        className="delete-button"
        onClick={() => onDelete(todo.id)}
        title="Delete todo"
      >
        <Trash2 size={16} />
      </button>
    </li>
  )
}

export default TodoItem
