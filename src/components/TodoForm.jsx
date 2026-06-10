import { useState } from 'react'

function TodoForm({ onAddTodo }) {
  const [todoText, setTodoText] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    onAddTodo(todoText)
    setTodoText('')
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <label className="sr-only" htmlFor="todo-input">
        할 일 입력
      </label>
      <input
        id="todo-input"
        className="todo-input"
        type="text"
        placeholder="새 할 일을 입력하세요"
        autoComplete="off"
        value={todoText}
        onChange={(event) => setTodoText(event.target.value)}
      />
      <button className="primary-button" type="submit">
        추가
      </button>
    </form>
  )
}

export default TodoForm
