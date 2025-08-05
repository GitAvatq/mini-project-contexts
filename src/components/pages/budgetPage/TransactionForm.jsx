import React, { useState } from "react";
import { useBudget } from "../../context/BudgetContext";

const categories = [
  "Salary",
  "Freelance",
  "Investments",
  "Food",
  "Transport",
  "Entertainment",
  "Bills",
  "Shopping",
  "Other",
];

const TransactionForm = () => {
  const [formData, setFormData] = useState({
    description: "",
    amount: 0,
    type: "expenses",
    category: "other",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addTransaction(formData);
    setFormData({
      description: "",
      amount: 0,
      type: "expenses",
      category: "other",
    });
  };

  const { addTransaction } = useBudget();
  return (
    <form
      className="bg-white p-6 rounded-lg shadow-md mb-8"
      onSubmit={handleSubmit}
    >
      <h2 className="text-xl font-semibold mb-4">Add New Transaction</h2>
      <div className="grid grid-cols-1 md:gird-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <input
            className="w-full p-2 border rounded-md focus:ring-blue-500 focus:border-blue-500"
            placeholder="Enter your description"
            type="text"
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Amount
          </label>
          <input
            className="w-full p-2 border rounded-md focus:ring-blue-500 focus:border-blue-500"
            placeholder="Enter your amount"
            type="number"
            value={formData.amount}
            onChange={(e) =>
              setFormData({ ...formData, amount: parseFloat(e.target.value) })
            }
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Type
          </label>
          <select
            className="w-full p-2 border rounded-md focus:ring-blue-500 focus:border-blue-500"
            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
          >
            <option value="expenses">Expenses</option>
            <option value="income">Income</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Category
          </label>
          <select
            value={formData.category}
            onChange={(e) =>
              setFormData({ ...formData, category: e.target.value })
            }
            className="w-full p-2 border rounded-md focus:ring-blue-500 focus:border-blue-500"
          >
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>
      <button
        disabled={!formData.amount || !formData.description}
        className="mt-4 w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 flex items-center justify-center gap-2"
      >
        Add Transaction
      </button>
    </form>
  );
};

export default TransactionForm;
