import axios from "axios";
import React, { createContext, useReducer } from "react";

export const todoContext = createContext(null);

const INITIAL_STATE = {
  todos: [],
};

const reducer = (state = INITIAL_STATE, action) => {
  switch (action.type) {
    case "GET_TODOS":
      return { ...state, todos: action.payload };
    case "ADD_TODO":
      return { ...state, todos: [...state.todos, action.payload] };
    case "REMOVE_TODO":
      return {
        ...state,
        todos: state.todos.filter((el) => el.id !== action.payload.id),
      };
    case "EDIT_TODO":
      return {
        ...state,
        todos: state.todos.map((el) =>
          el.id !== action.payload.id ? el : action.payload
        ),
      };
    case "TOGGLE_TODO":
      return {
        ...state,
        todos: state.todos.map((el) =>
          el.id !== action.payload.id ? el : action.payload
        ),
      };
    default:
      return state;
  }
};

const TodoContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, INITIAL_STATE);

  const API = "http://localhost:8000/todos";

  const getTodos = async () => {
    try {
      let { data } = await axios.get(API);
      dispatch({
        type: "GET_TODOS",
        payload: data,
      });
    } catch (error) {
      console.error("Our error:", error);
    }
  };

  const addTodo = async (newTodo) => {
    try {
      let { data } = await axios.post(API, newTodo);
      dispatch({
        type: "ADD_TODO",
        payload: data,
      });
    } catch (error) {
      console.error("Our error:", error);
    }
  };

  const removeTodo = async (id, editTodo) => {
    try {
      const { data } = await axios.delete(`${API}/${id}`, editTodo);
      dispatch({
        type: "REMOVE_TODO",
        payload: data,
      });
    } catch (error) {
      console.error("Our error:", error);
    }
  };

  const editTodo = async (id, editedTodo) => {
    try {
      let { data } = await axios.patch(`${API}/${id}`, editedTodo);
      dispatch({
        type: "EDIT_TODO",
        payload: data,
      });
    } catch (error) {
      console.error("Our error:", error);
    }
  };

  const checkTodo = async (id, check) => {
    try {
      let { data } = await axios.patch(`${API}/${id}`, check);
      dispatch({
        type: "TOGGLE_TODO",
        payload: data,
      });
    } catch (error) {
      console.error("Our Error:", error);
    }
  };

  return (
    <todoContext.Provider
      value={{
        todos: state.todos,
        getTodos: getTodos,
        addTodo: addTodo,
        removeTodo: removeTodo,
        editTodo: editTodo,
        checkTodo: checkTodo,
      }}
    >
      {children}
    </todoContext.Provider>
  );
};

export default TodoContextProvider;
