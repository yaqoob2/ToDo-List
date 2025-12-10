const TodoItem = ({ todo, onDelete }) => {
  return (
    <li className="todo-item">
      {todo.text}
      <button onClick={() => onDelete(todo.id)}>✕</button>
    </li>
  );
};

export default TodoItem;
