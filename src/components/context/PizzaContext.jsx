import axios from "axios";
import React, { createContext, useReducer } from "react";

export const pizzaContext = createContext();

const INITAL_STATE = {
  pizza: [],
  onePizza: null,
};

const API = "http://localhost:8000/pizza";

const reducer = (state, action) => {
  switch (action.type) {
    case "GET_PIZZAS":
      return { ...state, pizza: action.payload };
    case "GET_PIZZA":
      return { ...state, onePizza: action.payload };
    default:
      return state;
  }
};

const PizzaContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, INITAL_STATE);

  const getPizza = async () => {
    try {
      let { data } = await axios(API);
      dispatch({
        type: "GET_PIZZAS",
        payload: data,
      });
    } catch (error) {
      console.error("Our error:", error);
    }
  };

  const getOnePizza = async (id, edit) => {
    let { data } = await axios.patch(`${API}/${id}`, edit);
    dispatch({
      type: "GET_PIZZA",
      payload: data,
    });
  };

  const addPizza = async (newPizza) => {
    await axios.post(`${API}`, newPizza);
    getPizza();
  };

  const deletePizza = async (id) => {
    await axios.delete(`${API}/${id}`);
    getPizza();
  };

  const editPizza = async (id, newPizza) => {
    await axios.patch(`${API}/${id}`, newPizza);
    getPizza();
  };

  return (
    <pizzaContext.Provider
      value={{
        pizza: state.pizza,
        getPizza: getPizza,
        addPizza: addPizza,
        deletePizza: deletePizza,
        editPizza: editPizza,
        getOnePizza: getOnePizza,
        onePizza: state.onePizza,
      }}
    >
      {children}
    </pizzaContext.Provider>
  );
};

export default PizzaContextProvider;
