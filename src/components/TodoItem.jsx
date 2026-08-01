import { useState } from 'react'

export default function TodoItem({ todo, onToggle, onUpdate, onDelete, disabled }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(todo.title)

  async function handleSave() {
    const trimmed = editTitle.trim()
    if (!trimmed) return

    if (trimmed !== todo.title) {
      await onUpdate(todo._id, { title: trimmed })
    }

    setIsEditing(false)
  }

  function handleCancel() {
    setEditTitle(todo.title)
    setIsEditing(false)
  }

  async function handleToggle() {
    await onToggle(todo._id, !todo.completed)
  }

  async function handleDelete() {
    await onDelete(todo._id)
  }

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <label className="todo-check">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={handleToggle}
          disabled={disabled || isEditing}
        />
        <span className="checkmark" />
      </label>

      {isEditing ? (
        <div className="todo-edit">
          <input
            type="text"
            className="todo-input"
            value={editTitle}
            onChange={(event) => setEditTitle(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') handleSave()
              if (event.key === 'Escape') handleCancel()
            }}
            autoFocus
            maxLength={500}
          />
          <div className="todo-actions">
            <button type="button" className="btn btn-primary btn-sm" onClick={handleSave}>
              저장
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={handleCancel}>
              취소
            </button>
          </div>
        </div>
      ) : (
        <>
          <span className="todo-title">{todo.title}</span>
          <div className="todo-actions">
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setIsEditing(true)}
              disabled={disabled}
            >
              수정
            </button>
            <button
              type="button"
              className="btn btn-danger btn-sm"
              onClick={handleDelete}
              disabled={disabled}
            >
              삭제
            </button>
          </div>
        </>
      )}
    </li>
  )
}
