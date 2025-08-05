import { useContext, useEffect } from "react";
import AddTodo from "../../todo/add/AddTodo";
import TodoList from "../../todo/TodoList";
import "./Main.scss";
import { todoContext } from "../../context/TodoContextProvider";
import TodoItem from "../../todo/TodoItem";

const Main = () => {
  const { todos, getTodos } = useContext(todoContext);
  useEffect(() => {
    getTodos();
  }, []);

  return (
    <div id="main">
      <div className="main">
        <AddTodo />
        <h1>Todos</h1>
        <TodoList>
          {todos.map((el) => (
            <TodoItem key={el.id} eachTodo={el} />
          ))}
        </TodoList>
      </div>
    </div>
  );
};

export default Main;
