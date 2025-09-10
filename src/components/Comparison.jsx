import React, { useState } from 'react'
import { CheckCircle, XCircle, Star, Zap, Database, Layers, Code } from 'lucide-react'

const Comparison = () => {
  const [activeTab, setActiveTab] = useState('overview')

  const approaches = [
    {
      name: 'Local State (useState/useReducer)',
      icon: CheckCircle,
      category: 'Local',
      description: 'Component-level state management using React hooks',
      useCases: ['Simple component state', 'Form inputs', 'UI toggles', 'Component-specific data'],
      pros: [
        'No external dependencies',
        'Simple to understand and implement',
        'Built into React',
        'Great for component-specific state',
        'No performance overhead',
        'Easy to test'
      ],
      cons: [
        'State doesn\'t persist across components',
        'Can lead to prop drilling',
        'No global state sharing',
        'Limited scalability for complex apps',
        'No built-in dev tools',
        'Can become complex with nested state'
      ],
      performance: 'Excellent',
      learningCurve: 'Easy',
      boilerplate: 'Minimal',
      scalability: 'Low',
      devTools: 'None',
      bundleSize: '0KB'
    },
    {
      name: 'Context API',
      icon: Layers,
      category: 'Global',
      description: 'Built-in React solution for sharing state across components',
      useCases: ['Theme management', 'User authentication', 'Language settings', 'Medium-sized apps'],
      pros: [
        'Built into React',
        'No external dependencies',
        'Good for medium-sized applications',
        'Prevents prop drilling',
        'Works well with useReducer',
        'TypeScript friendly'
      ],
      cons: [
        'Can cause unnecessary re-renders',
        'No built-in dev tools',
        'Can become complex with multiple contexts',
        'Performance issues with frequent updates',
        'No time-travel debugging',
        'Limited middleware support'
      ],
      performance: 'Good',
      learningCurve: 'Medium',
      boilerplate: 'Medium',
      scalability: 'Medium',
      devTools: 'None',
      bundleSize: '0KB'
    },
    {
      name: 'Redux Toolkit',
      icon: Database,
      category: 'Global',
      description: 'Predictable state container with modern Redux patterns',
      useCases: ['Large applications', 'Complex state logic', 'Team collaboration', 'Enterprise apps'],
      pros: [
        'Predictable state updates',
        'Excellent DevTools support',
        'Time-travel debugging',
        'Great for large teams',
        'Mature ecosystem',
        'Strong community support',
        'Built-in async handling',
        'Immutable updates'
      ],
      cons: [
        'Steeper learning curve',
        'More boilerplate',
        'Can be overkill for simple apps',
        'Requires understanding of Redux concepts',
        'Larger bundle size',
        'Complex setup for beginners'
      ],
      performance: 'Excellent',
      learningCurve: 'Hard',
      boilerplate: 'High',
      scalability: 'Excellent',
      devTools: 'Excellent',
      bundleSize: '~47KB'
    },
    {
      name: 'Zustand',
      icon: Zap,
      category: 'Global',
      description: 'Lightweight, unopinionated state management',
      useCases: ['Small to medium apps', 'Quick prototyping', 'TypeScript projects', 'Performance-critical apps'],
      pros: [
        'Minimal boilerplate',
        'Excellent TypeScript support',
        'Great performance',
        'Easy to learn',
        'Built-in persistence',
        'DevTools support',
        'Small bundle size',
        'Flexible architecture'
      ],
      cons: [
        'Smaller ecosystem than Redux',
        'Less opinionated structure',
        'Newer library (less mature)',
        'Limited middleware options',
        'Less community resources',
        'No built-in async patterns'
      ],
      performance: 'Excellent',
      learningCurve: 'Easy',
      boilerplate: 'Minimal',
      scalability: 'Good',
      devTools: 'Good',
      bundleSize: '~2.5KB'
    }
  ]

  const metrics = [
    { name: 'Performance', key: 'performance' },
    { name: 'Learning Curve', key: 'learningCurve' },
    { name: 'Boilerplate', key: 'boilerplate' },
    { name: 'Scalability', key: 'scalability' },
    { name: 'Dev Tools', key: 'devTools' },
    { name: 'Bundle Size', key: 'bundleSize' }
  ]

  const getMetricColor = (value) => {
    switch (value) {
      case 'Excellent': return '#28a745'
      case 'Good': return '#17a2b8'
      case 'Medium': return '#ffc107'
      case 'Easy': return '#28a745'
      case 'Hard': return '#dc3545'
      case 'Minimal': return '#28a745'
      case 'High': return '#dc3545'
      case 'Low': return '#dc3545'
      case 'None': return '#6c757d'
      default: return '#6c757d'
    }
  }

  const recommendations = [
    {
      scenario: 'Simple Component State',
      recommendation: 'useState/useReducer',
      reason: 'Perfect for component-specific state with no external dependencies'
    },
    {
      scenario: 'Small to Medium App',
      recommendation: 'Context API or Zustand',
      reason: 'Context API for built-in solution, Zustand for better performance'
    },
    {
      scenario: 'Large Enterprise App',
      recommendation: 'Redux Toolkit',
      reason: 'Mature ecosystem, excellent DevTools, great for team collaboration'
    },
    {
      scenario: 'Performance Critical',
      recommendation: 'Zustand',
      reason: 'Minimal overhead, selective subscriptions, small bundle size'
    },
    {
      scenario: 'TypeScript Project',
      recommendation: 'Zustand',
      reason: 'Excellent TypeScript support with minimal configuration'
    },
    {
      scenario: 'Quick Prototyping',
      recommendation: 'useState or Zustand',
      reason: 'Minimal setup time and boilerplate'
    }
  ]

  return (
    <div className="comparison-section">
      <h2 className="demo-title">State Management Comparison</h2>
      <p className="demo-description">
        Comprehensive evaluation of different React state management approaches based on real-world usage patterns.
      </p>

      <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
        <button
          className={`nav-button ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
          style={{ marginRight: '1rem' }}
        >
          <Star size={20} style={{ marginRight: '8px' }} />
          Overview
        </button>
        <button
          className={`nav-button ${activeTab === 'metrics' ? 'active' : ''}`}
          onClick={() => setActiveTab('metrics')}
          style={{ marginRight: '1rem' }}
        >
          <Code size={20} style={{ marginRight: '8px' }} />
          Metrics
        </button>
        <button
          className={`nav-button ${activeTab === 'recommendations' ? 'active' : ''}`}
          onClick={() => setActiveTab('recommendations')}
        >
          <CheckCircle size={20} style={{ marginRight: '8px' }} />
          Recommendations
        </button>
      </div>

      {activeTab === 'overview' && (
        <div>
          {approaches.map((approach, index) => {
            const Icon = approach.icon
            return (
              <div key={index} style={{ marginBottom: '2rem', padding: '1.5rem', background: '#f8f9fa', borderRadius: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                  <Icon size={24} style={{ marginRight: '1rem', color: '#667eea' }} />
                  <h3 style={{ margin: 0, color: '#333' }}>{approach.name}</h3>
                  <span style={{ marginLeft: 'auto', padding: '0.25rem 0.75rem', background: '#667eea', color: 'white', borderRadius: '15px', fontSize: '0.8rem' }}>
                    {approach.category}
                  </span>
                </div>
                
                <p style={{ marginBottom: '1rem', color: '#666' }}>{approach.description}</p>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div className="pros">
                    <h4>Pros</h4>
                    <ul>
                      {approach.pros.map((pro, i) => (
                        <li key={i}>{pro}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="cons">
                    <h4>Cons</h4>
                    <ul>
                      {approach.cons.map((con, i) => (
                        <li key={i}>{con}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                <div style={{ marginTop: '1rem' }}>
                  <h4>Best Use Cases:</h4>
                  <p>{approach.useCases.join(', ')}</p>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {activeTab === 'metrics' && (
        <div>
          <table className="comparison-table">
            <thead>
              <tr>
                <th>Approach</th>
                {metrics.map(metric => (
                  <th key={metric.key}>{metric.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {approaches.map((approach, index) => (
                <tr key={index}>
                  <td style={{ fontWeight: '600' }}>{approach.name}</td>
                  {metrics.map(metric => (
                    <td key={metric.key}>
                      <span style={{ 
                        color: getMetricColor(approach[metric.key]),
                        fontWeight: '600'
                      }}>
                        {approach[metric.key]}
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          
          <div style={{ marginTop: '2rem', padding: '1rem', background: '#e3f2fd', borderRadius: '10px' }}>
            <h4>Metric Explanations:</h4>
            <ul style={{ marginLeft: '1rem' }}>
              <li><strong>Performance:</strong> Runtime performance and re-render optimization</li>
              <li><strong>Learning Curve:</strong> How easy it is to learn and get started</li>
              <li><strong>Boilerplate:</strong> Amount of code required to set up and use</li>
              <li><strong>Scalability:</strong> How well it handles growing application complexity</li>
              <li><strong>Dev Tools:</strong> Available debugging and development tools</li>
              <li><strong>Bundle Size:</strong> Impact on application bundle size</li>
            </ul>
          </div>
        </div>
      )}

      {activeTab === 'recommendations' && (
        <div>
          <h3 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>When to Use Each Approach</h3>
          
          {recommendations.map((rec, index) => (
            <div key={index} style={{ 
              marginBottom: '1rem', 
              padding: '1.5rem', 
              background: '#f8f9fa', 
              borderRadius: '10px',
              borderLeft: '4px solid #667eea'
            }}>
              <h4 style={{ margin: '0 0 0.5rem 0', color: '#333' }}>{rec.scenario}</h4>
              <p style={{ margin: '0 0 0.5rem 0', fontWeight: '600', color: '#667eea' }}>
                Recommended: {rec.recommendation}
              </p>
              <p style={{ margin: 0, color: '#666' }}>{rec.reason}</p>
            </div>
          ))}
          
          <div style={{ marginTop: '2rem', padding: '1.5rem', background: '#d4edda', borderRadius: '10px', borderLeft: '4px solid #28a745' }}>
            <h4 style={{ margin: '0 0 1rem 0', color: '#155724' }}>Key Takeaways</h4>
            <ul style={{ marginLeft: '1rem', color: '#155724' }}>
              <li>Start with local state (useState/useReducer) for component-specific needs</li>
              <li>Use Context API for simple global state in medium-sized apps</li>
              <li>Choose Redux Toolkit for large, complex applications with team collaboration</li>
              <li>Consider Zustand for performance-critical apps or TypeScript projects</li>
              <li>Evaluate based on your team's experience, app size, and performance requirements</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}

export default Comparison
