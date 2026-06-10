function formatDisplayDate(date) {
  return new Intl.DateTimeFormat('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  }).format(date)
}

function DateNavigation({ selectedDate, onMoveDate }) {
  return (
    <div className="date-navigation" aria-label="날짜 선택">
      <button
        className="date-button"
        type="button"
        onClick={() => onMoveDate(-1)}
      >
        이전
      </button>
      <p className="selected-date" aria-live="polite">
        {formatDisplayDate(selectedDate)}
      </p>
      <button
        className="date-button"
        type="button"
        onClick={() => onMoveDate(1)}
      >
        다음
      </button>
    </div>
  )
}

export default DateNavigation
