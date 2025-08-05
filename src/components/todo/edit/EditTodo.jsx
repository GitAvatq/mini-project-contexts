import React, { useContext, useState } from "react";
import { todoContext } from "../../context/TodoContextProvider";
import { PiArrowCircleDownDuotone } from "react-icons/pi";
import "./EditTodo.scss";

const EditTodo = ({ handleShow, eachTodo: todo }) => {
  const { editTodo } = useContext(todoContext);
  const [value, setValue] = useState(todo.task);
  const handleEdit = () => {
    const editedTodo = {
      task: value,
    };
    editTodo(todo.id, editedTodo);
    handleShow();
  };
  return (
    <div className="edit">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button onClick={handleEdit}>
        <PiArrowCircleDownDuotone />
      </button>
    </div>
  );
};

export default EditTodo;
