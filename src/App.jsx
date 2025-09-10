import React, { useState } from 'react'
import { CheckCircle, List, Zap, Database, Layers } from 'lucide-react'

// Import different implementations
import LocalStateTodo from './components/LocalStateTodo'
import ContextTodo from './components/ContextTodo'
import ReduxTodo from './components/ReduxTodo'
import ZustandTodo from './components/ZustandTodo'
import Comparison from './components/Comparison'

const App = () => {
  const [activeTab, setActiveTab] = useState('local')

  const tabs = [
    { id: 'local', label: 'Local State', icon: CheckCircle, component: LocalStateTodo },
    { id: 'context', label: 'Context API', icon: List, component: ContextTodo },
    { id: 'redux', label: 'Redux Toolkit', icon: Database, component: ReduxTodo },
    { id: 'zustand', label: 'Zustand', icon: Zap, component: ZustandTodo },
    { id: 'comparison', label: 'Comparison', icon: Layers, component: Comparison }
  ]

  const ActiveComponent = tabs.find(tab => tab.id === activeTab)?.component

  return (
    <div className="container">
      <header className="header">
        <h1>React State Management PoC</h1>
        <p>Compare different approaches to managing state in React applications</p>
      </header>

      <nav className="navigation">
        {tabs.map(tab => {
          const Icon = tab.icon
          return (
            <button
              key={tab.id}
              className={`nav-button ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <Icon size={20} style={{ marginRight: '8px' }} />
              {tab.label}
            </button>
          )
        })}
      </nav>

      <main>
        {ActiveComponent && <ActiveComponent />}
      </main>
    </div>
  )
}

export default App
