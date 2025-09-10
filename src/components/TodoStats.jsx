import React from 'react'

const TodoStats = ({ todos = [] }) => {
  const total = todos.length
  const completed = todos.filter(todo => todo.completed).length
  const pending = total - completed
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0

  return (
    <div className="stats">
      <div className="stat-item">
        <div className="stat-number">{total}</div>
        <div className="stat-label">Total</div>
      </div>
      <div className="stat-item">
        <div className="stat-number">{completed}</div>
        <div className="stat-label">Completed</div>
      </div>
      <div className="stat-item">
        <div className="stat-number">{pending}</div>
        <div className="stat-label">Pending</div>
      </div>
      <div className="stat-item">
        <div className="stat-number">{completionRate}%</div>
        <div className="stat-label">Complete</div>
      </div>
    </div>
  )
}

export default TodoStats
