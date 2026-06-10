import { useEffect, useState } from 'react'
import DateNavigation from './components/DateNavigation'
import TodoFilter from './components/TodoFilter'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
import './App.css'

const INITIAL_TODO_ID = 1
const TODO_STORAGE_KEY = 'todo-vanilla-items'
const FILTERS = {
  ALL: 'all',
  ACTIVE: 'active',
  COMPLETED: 'completed',
}

function createTodayDate() {
  const today = new Date()

  return new Date(today.getFullYear(), today.getMonth(), today.getDate())
}

function formatDateKey(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

function normalizeTodos(savedTodoList) {
  const usedTodoIds = new Set()

  return savedTodoList.map((todo, index) => {
    const fallbackTodoId = index + 1
    const savedTodoId =
      Number.isInteger(todo.id) && todo.id > 0 ? todo.id : fallbackTodoId
    let normalizedTodoId = savedTodoId

    while (usedTodoIds.has(normalizedTodoId)) {
      normalizedTodoId += 1
    }

    usedTodoIds.add(normalizedTodoId)

    return {
      id: normalizedTodoId,
      text: typeof todo.text === 'string' ? todo.text : '이름 없는 Todo',
      isCompleted: Boolean(todo.isCompleted),
      date:
        typeof todo.date === 'string'
          ? todo.date
          : formatDateKey(createTodayDate()),
    }
  })
}

function removeSavedTodos() {
  try {
    localStorage.removeItem(TODO_STORAGE_KEY)
  } catch {
    return
  }
}

function loadTodosFromLocalStorage() {
  try {
    const savedTodos = localStorage.getItem(TODO_STORAGE_KEY)

    if (!savedTodos) {
      return []
    }

    const parsedTodos = JSON.parse(savedTodos)

    if (!Array.isArray(parsedTodos)) {
      removeSavedTodos()
      return []
    }

    return normalizeTodos(parsedTodos)
  } catch {
    removeSavedTodos()
    return []
  }
}

function getNextTodoId(todoList) {
  if (todoList.length === 0) {
    return INITIAL_TODO_ID
  }

  return Math.max(...todoList.map((todo) => todo.id)) + 1
}

function App() {
  const [todos, setTodos] = useState(loadTodosFromLocalStorage)
  const [currentFilter, setCurrentFilter] = useState(FILTERS.ALL)
  const [selectedDate, setSelectedDate] = useState(createTodayDate)
  const [message, setMessage] = useState('')
  const selectedDateKey = formatDateKey(selectedDate)

  useEffect(() => {
    try {
      localStorage.setItem(TODO_STORAGE_KEY, JSON.stringify(todos))
    } catch {
      return
    }
  }, [todos])

  const filteredTodos = todos.filter((todo) => {
    if (todo.date !== selectedDateKey) {
      return false
    }

    if (currentFilter === FILTERS.ACTIVE) {
      return !todo.isCompleted
    }

    if (currentFilter === FILTERS.COMPLETED) {
      return todo.isCompleted
    }

    return true
  })

  const addTodo = (todoText) => {
    const trimmedTodoText = todoText.trim()

    if (trimmedTodoText === '') {
      setMessage('할 일을 입력한 뒤 추가해 주세요.')
      return
    }

    setTodos((currentTodos) => {
      const nextTodoId = getNextTodoId(currentTodos)

      return [
        ...currentTodos,
        {
          id: nextTodoId,
          text: trimmedTodoText,
          isCompleted: false,
          date: selectedDateKey,
        },
      ]
    })
    setMessage('')
  }

  const moveSelectedDate = (dayAmount) => {
    setSelectedDate(
      (currentDate) =>
        new Date(
          currentDate.getFullYear(),
          currentDate.getMonth(),
          currentDate.getDate() + dayAmount,
        ),
    )
    setMessage('')
  }

  const updateTodo = (todoId, nextText) => {
    const trimmedNextText = nextText.trim()

    if (trimmedNextText === '') {
      setMessage('수정할 내용을 비워둘 수 없습니다.')
      return false
    }

    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === todoId ? { ...todo, text: trimmedNextText } : todo,
      ),
    )
    setMessage('')
    return true
  }

  const toggleTodoComplete = (todoId) => {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === todoId
          ? { ...todo, isCompleted: !todo.isCompleted }
          : todo,
      ),
    )
    setMessage('')
  }

  const deleteTodo = (todoId) => {
    setTodos((currentTodos) =>
      currentTodos.filter((todo) => todo.id !== todoId),
    )
    setMessage('')
  }

  return (
    <main className="app">
      <section className="todo-panel" aria-labelledby="app-title">
        <header className="app-header">
          <p className="app-label">React Todo</p>
          <h1 id="app-title">오늘 할 일</h1>
        </header>

        <DateNavigation
          selectedDate={selectedDate}
          onMoveDate={moveSelectedDate}
        />

        <TodoForm onAddTodo={addTodo} />

        <p className="message" aria-live="polite">
          {message}
        </p>

        <TodoFilter
          currentFilter={currentFilter}
          onChangeFilter={setCurrentFilter}
        />

        <TodoList
          todos={filteredTodos}
          onUpdateTodo={updateTodo}
          onToggleTodoComplete={toggleTodoComplete}
          onDeleteTodo={deleteTodo}
        />
      </section>
    </main>
  )
}

export default App
