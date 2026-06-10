# React Todo Migration

Vanilla JS로 제작한 Todo 앱을 React Function Component 구조로 마이그레이션한 과제입니다.

## 구현 기능

- 텍스트 입력창과 추가 버튼을 통한 Todo 생성
- 빈 입력값 제출 시 안내 메시지 표시
- Todo 목록 조회
- Todo 인라인 수정, 완료 처리, 삭제
- 완료된 Todo 시각적 구분
- 전체 / 진행 중 / 완료 상태별 필터링
- 오늘 날짜 표시와 이전 / 다음 날짜 이동
- 선택된 날짜별 Todo 분리 관리
- localStorage 기반 Todo 저장 및 새로고침 후 복원

## 기술 스택

- Vite
- React
- Tailwind CSS v4

## 주요 구조

```text
src/
  components/
    DateNavigation.jsx
    TodoFilter.jsx
    TodoForm.jsx
    TodoItem.jsx
    TodoList.jsx
  App.jsx
  App.css
  index.css
  main.jsx
```

## 상태 관리

- `todos`: Todo 전체 목록
- `currentFilter`: 전체 / 진행 중 / 완료 필터 상태
- `selectedDate`: 현재 선택된 날짜
- `message`: 사용자 안내 메시지

Todo의 날짜는 `YYYY-MM-DD` 문자열로 저장해 선택된 날짜와 비교합니다.

## 로컬 스토리지

Todo 목록은 `todo-vanilla-items` 키로 JSON 형태로 저장합니다.

- 저장: `JSON.stringify(todos)`
- 복원: `JSON.parse(savedTodos)`
- 자동 저장: `todos` 변경 시 `useEffect`에서 처리
