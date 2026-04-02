import TodoItem from "./TodoItem";
import styles from "./TodoItems.module.css";
const TodoItems = ({ todoItems, OnDeleteClick }) => {
  return (
    <div className={styles.itemsContainer}>
      {todoItems.map((item) => (
        <TodoItem

          todoDate={item.dueDate}
          key={item.name}
          todoName={item.name}
          OnDeleteClick={OnDeleteClick}
        ></TodoItem>
      ))}
    </div>
  );
};

export default TodoItems;
