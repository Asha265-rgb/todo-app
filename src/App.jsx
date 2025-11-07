import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [todos, setTodos] = useState([])
  const [inputValue, setInputValue] = useState('')
  const [filter, setFilter] = useState('all')
  const [darkMode, setDarkMode] = useState(false)
  const [draggedItem, setDraggedItem] = useState(null)

  // Load from localStorage
  useEffect(() => {
    const savedTodos = localStorage.getItem('todos')
    const savedDarkMode = localStorage.getItem('darkMode')
    
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos))
    }
    if (savedDarkMode) {
      setDarkMode(JSON.parse(savedDarkMode))
    }
  }, [])

  // Save todos
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  // Save dark mode
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode))
  }, [darkMode])

  const addTodo = (e) => {
    e.preventDefault()
    if (inputValue.trim()) {
      const newTodo = {
        id: Date.now(),
        text: inputValue.trim(),
        completed: false
      }
      setTodos([...todos, newTodo])
      setInputValue('')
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

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed))
  }

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  const activeTodosCount = todos.filter(todo => !todo.completed).length

  // Drag and drop
  const handleDragStart = (e, index) => {
    setDraggedItem(index)
  }

  const handleDragOver = (e, index) => {
    e.preventDefault()
  }

  const handleDrop = (e, index) => {
    e.preventDefault()
    if (draggedItem !== null && draggedItem !== index) {
      const newTodos = [...filteredTodos]
      const [movedItem] = newTodos.splice(draggedItem, 1)
      newTodos.splice(index, 0, movedItem)
      
      const originalIds = todos.map(todo => todo.id)
      const newOrderIds = newTodos.map(todo => todo.id)
      
      const reorderedTodos = newOrderIds.map(id => 
        todos.find(todo => todo.id === id)
      )
      
      setTodos(reorderedTodos)
    }
    setDraggedItem(null)
  }

  return (
    <div className={`app ${darkMode ? 'dark' : 'light'}`}>
      <div className="container">
        <header className="header">
          <h1>TODO</h1>
          <button 
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
        </header>

        <main className="main">
          <form onSubmit={addTodo} className="todo-form">
            <div className="input-container">
              <div className="check-placeholder"></div>
              <input
                type="text"
                className="todo-input"
                placeholder="Create a new todo..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
            </div>
          </form>

          <div className="todo-list">
            {filteredTodos.map((todo, index) => (
              <div
                key={todo.id}
                className={`todo-item ${todo.completed ? 'completed' : ''}`}
                draggable
                onDragStart={(e) => handleDragStart(e, index)}
                onDragOver={(e) => handleDragOver(e, index)}
                onDrop={(e) => handleDrop(e, index)}
              >
                <div className="todo-content">
                  <button
                    className={`checkbox ${todo.completed ? 'checked' : ''}`}
                    onClick={() => toggleTodo(todo.id)}
                  >
                    {todo.completed && '✓'}
                  </button>
                  <span className="todo-text">{todo.text}</span>
                </div>
                <button
                  className="delete-btn"
                  onClick={() => deleteTodo(todo.id)}
                >
                  ×
                </button>
              </div>
            ))}
          </div>

          <div className="todo-footer">
            <span className="items-left">
              {activeTodosCount} item{activeTodosCount !== 1 ? 's' : ''} left
            </span>
            
            <div className="filters">
              <button
                className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                onClick={() => setFilter('all')}
              >
                All
              </button>
              <button
                className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
                onClick={() => setFilter('active')}
              >
                Active
              </button>
              <button
                className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
                onClick={() => setFilter('completed')}
              >
                Completed
              </button>
            </div>

            <button
              className="clear-completed"
              onClick={clearCompleted}
            >
              Clear Completed
            </button>
          </div>
        </main>

        <footer className="footer">
          <p>Drag and drop to reorder list</p>
        </footer>
      </div>
    </div>
  )
}

export default App
