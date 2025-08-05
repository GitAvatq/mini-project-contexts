import React, { useContext, useState } from "react";
import "./AddTodo.scss";
import { todoContext } from "../../context/TodoContextProvider";
const AddTodo = () => {
  const { addTodo } = useContext(todoContext);
  const [value, setValue] = useState("");
  const handleAdd = () => {
    if (value) {
      const newTodo = {
        task: value,
        completed: false,
      };
      addTodo(newTodo);
      setValue("");
    } else {
      alert("Empty value!");
    }
  };
  return (
    <div className="add">
      <h1>Add Todo</h1>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
};

export default AddTodo;
