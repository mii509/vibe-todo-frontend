import { useCallback, useEffect, useState } from 'react'
import { createTodo, deleteTodo, fetchTodos, updateTodo } from './api/todos'
import { API_BASE_URL } from './config'
import TodoForm from './components/TodoForm'
import TodoItem from './components/TodoItem'
import './App.css'

function App() {
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const loadTodos = useCallback(async () => {
    setError('')
    setLoading(true)

    try {
      const data = await fetchTodos()
      setTodos(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadTodos()
  }, [loadTodos])

  async function runAction(action) {
    setError('')
    setBusy(true)

    try {
      await action()
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  function handleAdd(title) {
    return runAction(async () => {
      const todo = await createTodo(title)
      setTodos((prev) => [todo, ...prev])
    })
  }

  function handleToggle(id, completed) {
    return runAction(async () => {
      const updated = await updateTodo(id, { completed })
      setTodos((prev) => prev.map((todo) => (todo._id === id ? updated : todo)))
    })
  }

  function handleUpdate(id, updates) {
    return runAction(async () => {
      const updated = await updateTodo(id, updates)
      setTodos((prev) => prev.map((todo) => (todo._id === id ? updated : todo)))
    })
  }

  function handleDelete(id) {
    return runAction(async () => {
      await deleteTodo(id)
      setTodos((prev) => prev.filter((todo) => todo._id !== id))
    })
  }

  const completedCount = todos.filter((todo) => todo.completed).length

  return (
    <div className="app" style={{ '--api-base-url': `"${API_BASE_URL}"` }}>
      <div className="container">
        <header className="header">
          <h1>할일 목록</h1>
          <p className="subtitle">
            {todos.length > 0
              ? `${completedCount} / ${todos.length} 완료`
              : '오늘 할 일을 추가해 보세요'}
          </p>
        </header>

        <TodoForm onAdd={handleAdd} disabled={busy} />

        {error && (
          <div className="alert alert-error" role="alert">
            {error}
          </div>
        )}

        {loading ? (
          <p className="status-message">할일을 불러오는 중...</p>
        ) : todos.length === 0 ? (
          <p className="status-message empty">등록된 할일이 없습니다.</p>
        ) : (
          <ul className="todo-list">
            {todos.map((todo) => (
              <TodoItem
                key={todo._id}
                todo={todo}
                onToggle={handleToggle}
                onUpdate={handleUpdate}
                onDelete={handleDelete}
                disabled={busy}
              />
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default App
