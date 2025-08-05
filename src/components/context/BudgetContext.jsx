import { createContext, useContext, useEffect, useReducer } from "react";

export const BudgetContext = createContext();

const localData = () => {
  let data = localStorage.getItem("budget_transactions");
  return {
    transactions: data ? JSON.parse(data) : [],
  };
};

const INITAL_STATE = localData();

const budgetReducer = (state, action) => {
  switch (action.type) {
    case "ADD_TRANSACTION":
      return {
        ...state,
        transactions: [...state.transactions, action.payload],
      };
    case "DELETE_TRANSACTION":
      return {
        ...state,
        transactions: state.transactions.filter(
          (el) => el.id !== action.payload
        ),
      };
    default:
      return state;
  }
};

const BudgetContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(budgetReducer, INITAL_STATE);

  useEffect(() => {
    localStorage.setItem(
      "budget_transactions",
      JSON.stringify(state.transactions)
    );
  }, [state.transactions]);

  const addTransaction = (transaction) => {
    dispatch({
      type: "ADD_TRANSACTION",
      payload: {
        ...transaction,
        id: Date.now(),
        date: new Date().toString(),
      },
    });
  };

  const deleteTransaction = (id) => {
    dispatch({
      type: "DELETE_TRANSACTION",
      payload: id,
    });
  };

  //balance
  const balance = state.transactions.reduce((acc, el) => {
    return el.type === "income" ? acc + el.amount : acc - el.amount;
  }, 0);

  //income
  const income = state.transactions.reduce((acc, el) => {
    return el.type === "income" ? acc + el.amount : acc;
  }, 0);

  //expenses
  const expenses = state.transactions
    // .filter((el) => el.type === "expenses")
    .reduce((acc, el) => {
      return el.type === "expenses" ? acc + el.amount : acc;
    }, 0);

  return (
    <BudgetContext.Provider
      value={{
        addTransaction,
        transactions: state.transactions,
        deleteTransaction,
        balance,
        income,
        expenses,
      }}
    >
      {children}
    </BudgetContext.Provider>
  );
};

export default BudgetContextProvider;

export const useBudget = () => {
  return useContext(BudgetContext);
};
