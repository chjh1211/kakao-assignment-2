import { useState } from 'react'

function TodoItem({
  todo,
  onUpdateTodo,
  onToggleTodoComplete,
  onDeleteTodo,
}) {
  const [isEditing, setIsEditing] = useState(false)
  const [editedText, setEditedText] = useState(todo.text)

  const startEditing = () => {
    setEditedText(todo.text)
    setIsEditing(true)
  }

  const cancelEditing = () => {
    setEditedText(todo.text)
    setIsEditing(false)
  }

  const submitEditing = (event) => {
    event.preventDefault()

    const isUpdated = onUpdateTodo(todo.id, editedText)

    if (isUpdated) {
      setIsEditing(false)
    }
  }

  return (
    <li className={todo.isCompleted ? 'todo-item completed' : 'todo-item'}>
      {isEditing ? (
        <form className="edit-form" onSubmit={submitEditing}>
          <label className="sr-only" htmlFor={`edit-todo-${todo.id}`}>
            Todo 수정
          </label>
          <input
            id={`edit-todo-${todo.id}`}
            className="edit-input"
            type="text"
            value={editedText}
            onChange={(event) => setEditedText(event.target.value)}
            autoFocus
          />
          <div className="todo-actions">
            <button className="todo-button complete-button" type="submit">
              저장
            </button>
            <button className="todo-button" type="button" onClick={cancelEditing}>
              취소
            </button>
          </div>
        </form>
      ) : (
        <>
          <span className="todo-text">{todo.text}</span>
          <div className="todo-actions">
            <button className="todo-button" type="button" onClick={startEditing}>
              수정
            </button>
            <button
              className="todo-button complete-button"
              type="button"
              onClick={() => onToggleTodoComplete(todo.id)}
            >
              {todo.isCompleted ? '취소' : '완료'}
            </button>
            <button
              className="todo-button delete-button"
              type="button"
              onClick={() => onDeleteTodo(todo.id)}
            >
              삭제
            </button>
          </div>
        </>
      )}
    </li>
  )
}

export default TodoItem
