import { useState } from 'react'

export default function TodoForm({ onAdd, disabled }) {
  const [title, setTitle] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()

    const trimmed = title.trim()
    if (!trimmed) return

    await onAdd(trimmed)
    setTitle('')
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="todo-input"
        placeholder="할일을 입력하세요"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        disabled={disabled}
        maxLength={500}
      />
      <button type="submit" className="btn btn-primary" disabled={disabled || !title.trim()}>
        추가
      </button>
    </form>
  )
}
