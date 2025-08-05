import React, { useContext } from "react";
import { Route, Routes } from "react-router-dom";
import Main from "./components/pages/main/Main";
import InfoPage from "./components/pages/info/InfoPage";
import Header from "./components/layouts/header/Header";
import { toggleThemeContext } from "./components/context/ToggleTheme";
import Pizza from "./components/pages/pizza/Pizza";
import BudgetPage from "./components/pages/budgetPage/BudgetPage";
import BudgetContextProvider from "./components/context/BudgetContext";

const App = () => {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/info" element={<InfoPage />} />
        <Route path="/pizza" element={<Pizza />} />
        <Route path="/budget" element={<BudgetPage />} />
      </Routes>
    </>
  );
};

export default App;
