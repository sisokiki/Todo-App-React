import "bootstrap/dist/css/bootstrap.min.css";
import style from "./TodoItem.module.css";
import { useState } from "react";
function Top({ onNewItem }) {
  const [todoName, setTodoName] = useState("");
  const [dueDate, setDueDate] = useState("");

  const handleNameChange = (event) => {
    setTodoName(event.target.value);
  };
  const handleDateChange = (event) => {
    setDueDate(event.target.value);
  };

  const handleaddButtonClicked = (event) => {
    onNewItem(todoName, dueDate);
    setDueDate("");
    setTodoName("");
  };

  return (
    <div className="container ">
      {/* 1st */}
      <div className="row">
        <div className="col-sm-6">
          <input
            type="text"
            placeholder="Enter To-Do"
            value={todoName}
            onChange={handleNameChange}
          />
        </div>
        <div className="col-sm-4">
          <input type="date" value={dueDate} onChange={handleDateChange} />
        </div>
        <div className="col-sm-2">
          <button
            type="button"
            className={`${style["my-btn"]} btn btn-success`}
            onClick={handleaddButtonClicked}
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
export default Top;
