import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import TodoContextProvider from "./components/context/TodoContextProvider.jsx";
import ToggleTheme from "./components/context/ToggleTheme.jsx";
import PizzaContextProvider from "./components/context/PizzaContext.jsx";
import BudgetContextProvider from "./components/context/BudgetContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <BudgetContextProvider>
        <TodoContextProvider>
          <PizzaContextProvider>
            <ToggleTheme>
              <App />
            </ToggleTheme>
          </PizzaContextProvider>
        </TodoContextProvider>
      </BudgetContextProvider>
    </BrowserRouter>
  </StrictMode>
);
