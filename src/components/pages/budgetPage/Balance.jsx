import React from "react";
import { FaDollarSign } from "react-icons/fa6";
import TransactionForm from "./TransactionForm";
import TransactionList from "./TransactionList";
import { useBudget } from "../../context/BudgetContext";

const Balance = () => {
  const { balance, expenses, income } = useBudget();
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 mx-auto py-5 px-5">
        <div className="bg bg-blue-300 p-6 rounded-lg shadow-md flex justify-between items-center">
          <div className="flex items-center gap-2 mb-2">
            <FaDollarSign size={26} />
            <h2 className="text-2xl font-semibold">Current Balance</h2>
          </div>
          <p className="text-2xl font-bold">{balance}</p>
        </div>
        <div className="bg bg-green-300 p-6 rounded-lg shadow-md flex justify-between items-center">
          <div className="flex items-center gap-2 mb-2">
            <FaDollarSign size={26} />
            <h2 className="text-2xl font-semibold">Total Income</h2>
          </div>
          <p className="text-2xl font-bold">{income}</p>
        </div>
        <div className="bg bg-red-300 p-6 rounded-lg shadow-md flex justify-between items-center">
          <div className="flex items-center gap-2 mb-2">
            <FaDollarSign size={26} />
            <h2 className="text-2xl font-semibold">Expenses</h2>
          </div>
          <p className="text-2xl font-bold">{expenses}</p>
        </div>
      </div>
      <TransactionForm />
      <TransactionList />
    </>
  );
};

export default Balance;
