import TodoItem from "./TodoItem";
import style from "./TodoItems.module.css";
const TodoItems = ({ todoItem, onDeleteClick }) => {
  return (
    <div className={`${style["item-container"]}`}>
      {todoItem.map((item) => (
        <TodoItem
          key={item.name}
          todoItem={item.name}
          todoDate={item.dueDate}
          onDeleteClick={onDeleteClick}
        ></TodoItem>
      ))}
    </div>
  );
};
export default TodoItems;
