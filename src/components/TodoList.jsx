import TodoItem from './TodoItem'

function TodoList({
  todos,
  onUpdateTodo,
  onToggleTodoComplete,
  onDeleteTodo,
}) {
  if (todos.length === 0) {
    return (
      <p className="empty-state">표시할 Todo가 없습니다.</p>
    )
  }

  return (
    <ul className="todo-list" aria-label="Todo 목록">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onUpdateTodo={onUpdateTodo}
          onToggleTodoComplete={onToggleTodoComplete}
          onDeleteTodo={onDeleteTodo}
        />
      ))}
    </ul>
  )
}

export default TodoList
