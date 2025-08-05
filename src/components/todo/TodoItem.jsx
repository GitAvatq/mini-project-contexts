import React, { useContext, useState } from "react";
import EditTodo from "./edit/EditTodo";
import { CiSquareRemove } from "react-icons/ci";
import { FaEdit } from "react-icons/fa";
import { IoMdCheckboxOutline } from "react-icons/io";
import "./Todo.scss";
import { todoContext } from "../context/TodoContextProvider";

const TodoItem = ({ eachTodo: todo }) => {
  const { removeTodo, checkTodo } = useContext(todoContext);
  const [isCheck, setIsCheck] = useState(false);
  const [isShow, setIsShow] = useState(false);

  const handleRemove = () => {
    removeTodo(todo.id);
  };

  const handleCheck = () => {
    setIsCheck((prev) => !prev);
    const check = {
      completed: isCheck,
    };
    checkTodo(todo.id, check);
  };

  const handleShow = () => {
    setIsShow((prev) => !prev);
  };

  return (
    <>
      <li className="todo-li">
        <h4
          style={{
            textDecoration: `${todo.completed ? "line-through" : "none"}`,
          }}
        >
          {todo.task}
        </h4>
        <div className="todo-li__btns">
          <button onClick={handleRemove} className="todo-li__remove-btn">
            <CiSquareRemove />
          </button>

          {isShow ? (
            <EditTodo handleShow={handleShow} eachTodo={todo} />
          ) : (
            <button className="todo-li__edit-btn" onClick={handleShow}>
              <FaEdit />
            </button>
          )}
          <button onClick={handleCheck} className="todo-li__check-btn">
            <IoMdCheckboxOutline />
          </button>
        </div>
      </li>
    </>
  );
};

export default TodoItem;
