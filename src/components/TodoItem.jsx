import "bootstrap/dist/css/bootstrap.min.css";
import style from "./TodoItem.module.css"
function TodoItem({ todoItem, todoDate, onDeleteClick }) {
  return (
    <div className="container">
      <div className="row">
        {/* 2nd */}
        <div className={`${style.textRelated1} col-sm-6`}>{todoItem}</div>
        <div className={`${style.textRelated2} col-sm-4`}>{todoDate}</div>
        <div className="col-sm-2">
          <button type="button" className={`${style["my-btn"]} ${style["btn-danger"]} btn`}
          onClick={()=>onDeleteClick(todoItem)}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
export default TodoItem;
