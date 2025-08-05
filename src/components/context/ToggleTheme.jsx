import React, { createContext, useReducer } from "react";

export const toggleThemeContext = createContext(null);

const reducer = (state, action) => {
  switch (action.type) {
    case "TOGGLE":
      return state === "light" ? "dark" : "light";

    default:
      state;
  }
};

const ToggleTheme = ({ children }) => {
  const [theme, dispatch] = useReducer(reducer, "light");
  
  const toggleTheme = () => dispatch({ type: "TOGGLE" });

  return (
    <toggleThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </toggleThemeContext.Provider>
  );
};

export default ToggleTheme;
