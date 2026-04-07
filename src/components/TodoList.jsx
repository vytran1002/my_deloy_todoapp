function TodoList({ todos, deleteTodo, toggleTodo }) {
  return (
    <ul className="todo-list">
      {todos.map(todo => (
        <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
          <span onClick={() => toggleTodo(todo.id)} className="todo-text">
            {todo.text}
          </span>
          <button onClick={() => deleteTodo(todo.id)} className="delete-button">Delete</button>
        </li>
      ))}
    </ul>
  )
}

export default TodoList
