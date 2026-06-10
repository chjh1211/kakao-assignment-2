const FILTER_OPTIONS = [
  { value: 'all', label: '전체' },
  { value: 'active', label: '진행 중' },
  { value: 'completed', label: '완료' },
]

function TodoFilter({ currentFilter, onChangeFilter }) {
  return (
    <div className="filter-tabs" aria-label="Todo 상태 필터">
      {FILTER_OPTIONS.map((filterOption) => {
        const isSelectedFilter = filterOption.value === currentFilter

        return (
          <button
            key={filterOption.value}
            className={
              isSelectedFilter ? 'filter-button active' : 'filter-button'
            }
            type="button"
            aria-pressed={isSelectedFilter}
            onClick={() => onChangeFilter(filterOption.value)}
          >
            {filterOption.label}
          </button>
        )
      })}
    </div>
  )
}

export default TodoFilter
